package com.institutional.forex.engine.scraper;

import com.institutional.forex.config.AppProperties;
import com.institutional.forex.engine.network.StealthNetworkClient;
import com.institutional.forex.engine.normalizer.CalendarFilterAndNormalizer;
import com.institutional.forex.model.dto.SyncSessionStatus;
import com.institutional.forex.model.entity.EconomicEventEntity;
import com.institutional.forex.model.entity.MacroIndicatorEntity;
import com.institutional.forex.model.enums.ImpactLevel;
import com.institutional.forex.registry.OmniIndicatorRegistry;
import com.institutional.forex.registry.OmniMacroSeederAndValidator;
import com.institutional.forex.repository.EconomicEventRepository;
import com.institutional.forex.repository.MacroIndicatorRepository;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.YearMonth;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.*;

/**
 * TradingEconomicsScraperService v3.0: Multi-currency parallel scraper extracting
 * all 42 institutional macroeconomic indicators across all 10 TradingEconomics sections
 * (Overview, GDP, Labour, Prices, Money, Trade, Government, Business, Consumer, Housing),
 * parsing exact site reference periods (e.g., Sep/26, Oct/26, Nov/26, Jun/26, Dec/25)
 * into verified release timestamps and data vintage metrics.
 */
@Service
public class TradingEconomicsScraperService {

    private static final Logger log = LoggerFactory.getLogger(TradingEconomicsScraperService.class);

    private final StealthNetworkClient networkClient;
    private final OmniIndicatorRegistry indicatorRegistry;
    private final MacroIndicatorRepository macroIndicatorRepository;
    private final EconomicEventRepository economicEventRepository;
    private final CalendarFilterAndNormalizer calendarFilterAndNormalizer;
    private final AppProperties appProperties;

    public TradingEconomicsScraperService(StealthNetworkClient networkClient,
                                          OmniIndicatorRegistry indicatorRegistry,
                                          MacroIndicatorRepository macroIndicatorRepository,
                                          EconomicEventRepository economicEventRepository,
                                          CalendarFilterAndNormalizer calendarFilterAndNormalizer,
                                          AppProperties appProperties) {
        this.networkClient = networkClient;
        this.indicatorRegistry = indicatorRegistry;
        this.macroIndicatorRepository = macroIndicatorRepository;
        this.economicEventRepository = economicEventRepository;
        this.calendarFilterAndNormalizer = calendarFilterAndNormalizer;
        this.appProperties = appProperties;
    }

    @Transactional
    public int scrapeIndicatorsForCurrency(String currency) {
        return scrapeIndicatorsForCurrency(currency, null);
    }

    private record ScrapedCandidate(
            String canonicalName,
            String rawName,
            Double lastVal,
            Double prevVal,
            Double highVal,
            Double lowVal,
            String unit,
            String sitePeriodRaw,
            int score,
            boolean convertedFromLevel
    ) {}

    /**
     * Scrapes all macroeconomic indicator tables for a specific currency from TradingEconomics,
     * evaluating all candidate rows per canonical indicator with unit-aware scoring & scale normalization,
     * parsing exact site reference periods (e.g. Oct/26, Sep/26, Jun/26), and computing UTC release dates.
     */
    @Transactional
    public int scrapeIndicatorsForCurrency(String currency, List<SyncSessionStatus.SyncChangeLog> changeLogCollector) {
        OmniIndicatorRegistry.CountryMetadata country = indicatorRegistry.getCountryMetadata(currency);
        if (country == null) {
            log.warn("Skipping unknown currency: {}", currency);
            return 0;
        }

        String baseUrl = appProperties.getEndpoints().getTradingEconomicsBaseUrl();
        String url = baseUrl + "/" + country.tradingEconomicsSlug() + "/indicators";
        log.info("[TE Scraper v3.1] Starting unit-validated 42-indicator extraction for {} ({}) -> {}", currency, country.countryName(), url);

        int updatedCount = 0;
        LocalDateTime nowUtc = LocalDateTime.now(ZoneOffset.UTC);

        try {
            Document doc = networkClient.fetchDocument(url);
            Elements rows = doc.select("table.table-hover tr, table.table tr, tr[data-symbol]");

            Map<String, ScrapedCandidate> bestCandidates = new LinkedHashMap<>();

            for (Element row : rows) {
                Elements cells = row.select("td");
                if (cells.size() < 4) {
                    continue;
                }

                String rawIndicatorName = cells.get(0).text().trim();
                if (rawIndicatorName.isEmpty()) continue;

                // 1. Primary canonical mapping across 42 indicators
                String canonicalName = indicatorRegistry.matchStandardIndicator(rawIndicatorName, currency);
                // 2. Fuzzy Keyword Fallback matching if primary dictionary lookup missed
                if (canonicalName == null) {
                    canonicalName = matchIndicatorFuzzy(rawIndicatorName, currency);
                }
                if (canonicalName == null) continue;

                OmniIndicatorRegistry.IndicatorSpec spec = indicatorRegistry.getSpecByCanonicalName(canonicalName);
                if (spec == null) continue;

                Double lastVal = parseDoubleSafe(cells.get(1).text());
                Double prevVal = parseDoubleSafe(cells.get(2).text());
                Double highestVal = cells.size() > 3 ? parseDoubleSafe(cells.get(3).text()) : null;
                Double lowestVal = cells.size() > 4 ? parseDoubleSafe(cells.get(4).text()) : null;
                String rawUnit = cells.size() > 5 ? cells.get(5).text().trim() : "";
                String sitePeriodRaw = cells.size() > 6 ? cells.get(6).text().trim() : null;

                OmniMacroSeederAndValidator.BaselineIndicatorRecord baseline =
                        OmniMacroSeederAndValidator.getBaseline(currency, canonicalName);

                ScrapedCandidate candidate = evaluateAndNormalizeCandidate(
                        canonicalName, rawIndicatorName, lastVal, prevVal, highestVal, lowestVal,
                        rawUnit, sitePeriodRaw, currency, spec, baseline);

                if (candidate == null) {
                    continue;
                }

                ScrapedCandidate existing = bestCandidates.get(canonicalName);
                if (existing == null || candidate.score() > existing.score()) {
                    bestCandidates.put(canonicalName, candidate);
                }
            }

            for (Map.Entry<String, ScrapedCandidate> entry : bestCandidates.entrySet()) {
                String canonicalName = entry.getKey();
                ScrapedCandidate cand = entry.getValue();
                OmniIndicatorRegistry.IndicatorSpec spec = indicatorRegistry.getSpecByCanonicalName(canonicalName);
                OmniMacroSeederAndValidator.BaselineIndicatorRecord baseline =
                        OmniMacroSeederAndValidator.getBaseline(currency, canonicalName);

                Optional<MacroIndicatorEntity> opt = macroIndicatorRepository.findByCurrencyAndIndicatorName(currency, canonicalName);
                MacroIndicatorEntity entity;

                if (opt.isPresent()) {
                    entity = opt.get();
                } else {
                    double target = indicatorRegistry.getTargetRateForCurrency(canonicalName, currency);
                    entity = new MacroIndicatorEntity(currency, spec.pillarNumber(), spec.category(),
                            canonicalName, spec.intraWeight(), target, spec.frequency(),
                            cand.unit());
                    if (baseline != null) {
                        applyBaselineFields(entity, baseline, nowUtc);
                    }
                }

                // Repair any previously unit-corrupted target/consensus/stdDev metadata before writing validated value
                boolean wasCorrupted = isEntityUnitOrScaleCorrupted(entity, spec, baseline);
                if (wasCorrupted && baseline != null) {
                    applyBaselineFields(entity, baseline, nowUtc);
                }

                Double oldVal = entity.getLastValue();
                String oldDate = entity.getReleaseDateRaw();

                if (cand.lastVal() != null) {
                    if (oldVal != null && Math.abs(oldVal - cand.lastVal()) > 0.0001) {
                        if (changeLogCollector != null) {
                            changeLogCollector.add(new SyncSessionStatus.SyncChangeLog(
                                    nowUtc, currency, canonicalName, oldVal, cand.lastVal(), oldDate, cand.sitePeriodRaw()
                            ));
                            log.info("[DIFF DISCOVERED] {} {}: Old={} -> New={} (Period: {}, Raw: '{}')",
                                    currency, canonicalName, oldVal, cand.lastVal(), cand.sitePeriodRaw(), cand.rawName());
                        }
                    }
                    entity.setLastValue(cand.lastVal());
                }

                if (cand.prevVal() != null) entity.setPreviousValue(cand.prevVal());
                if (!cand.convertedFromLevel()) {
                    if (cand.highVal() != null) entity.setHighestValue(cand.highVal());
                    if (cand.lowVal() != null) entity.setLowestValue(cand.lowVal());
                }
                entity.setUnit(cand.unit());

                if (cand.sitePeriodRaw() != null && !cand.sitePeriodRaw().isEmpty()) {
                    entity.setReferencePeriod(cand.sitePeriodRaw());
                    LocalDateTime estimatedRelease = parseSiteReferencePeriodToReleaseUtc(
                            cand.sitePeriodRaw(), canonicalName, spec.frequency(), baseline);
                    if (estimatedRelease != null) {
                        entity.setExactReleaseTimestampUtc(estimatedRelease);
                        entity.setReleaseDateRaw(estimatedRelease.toLocalDate().toString() + " (" + cand.sitePeriodRaw() + ")");
                    } else {
                        entity.setReleaseDateRaw(cand.sitePeriodRaw());
                    }
                }

                if (entity.getConsensusValue() == null) {
                    if (baseline != null) {
                        entity.setConsensusValue(baseline.consensus());
                    } else if (entity.getForecastValue() != null) {
                        entity.setConsensusValue(entity.getForecastValue());
                    } else if (entity.getPreviousValue() != null) {
                        entity.setConsensusValue(entity.getPreviousValue());
                    } else {
                        entity.setConsensusValue(entity.getTargetRate());
                    }
                }

                if (entity.getLastValue() == null && baseline != null) entity.setLastValue(baseline.last());
                if (entity.getPreviousValue() == null && baseline != null) entity.setPreviousValue(baseline.prev());
                if (entity.getForecastValue() == null && baseline != null) entity.setForecastValue(baseline.forecast());
                if (entity.getHistoricalStdDev() == null && baseline != null) entity.setHistoricalStdDev(baseline.stdDev());
                if (entity.getHistoricalMean() == null || (entity.getLastValue() != null && Math.abs(entity.getHistoricalMean() - entity.getLastValue()) < 0.0001)) {
                    entity.setHistoricalMean(baseline != null ? baseline.target() : entity.getTargetRate());
                }

                entity.setUpdatedAtUtc(nowUtc);
                macroIndicatorRepository.save(entity);
                updatedCount++;
            }

            log.info("[TE Scraper Finished] {} -> Successfully updated {} unit-verified institutional indicators", currency, updatedCount);
        } catch (Exception ex) {
            log.error("[TE Scraper Error] Failed scraping indicators for {}: {}. Institutional 42-indicator baseline preserved.", currency, ex.getMessage());
        }

        return updatedCount;
    }

    private void applyBaselineFields(MacroIndicatorEntity entity,
                                     OmniMacroSeederAndValidator.BaselineIndicatorRecord baseline,
                                     LocalDateTime nowUtc) {
        entity.setLastValue(baseline.last());
        entity.setPreviousValue(baseline.prev());
        entity.setConsensusValue(baseline.consensus());
        entity.setForecastValue(baseline.forecast());
        entity.setHighestValue(baseline.high());
        entity.setLowestValue(baseline.low());
        entity.setTargetRate(baseline.target());
        entity.setHistoricalMean(baseline.target());
        entity.setHistoricalStdDev(baseline.stdDev());
        entity.setUnit(baseline.unit());
        entity.setReferencePeriod(baseline.referencePeriod());
        LocalDateTime relUtc = parseSiteReferencePeriodToReleaseUtc(
                baseline.referencePeriod(), baseline.name(), baseline.frequency(), baseline);
        entity.setExactReleaseTimestampUtc(relUtc != null ? relUtc : nowUtc.minusDays(baseline.daysAgoReleased()));
    }

    private boolean isEntityUnitOrScaleCorrupted(MacroIndicatorEntity entity,
                                                 OmniIndicatorRegistry.IndicatorSpec spec,
                                                 OmniMacroSeederAndValidator.BaselineIndicatorRecord baseline) {
        String expectedUnit = spec.unit();
        String curUnit = entity.getUnit() != null ? entity.getUnit().trim() : "";
        if (!curUnit.isEmpty() && !curUnit.equalsIgnoreCase(expectedUnit)) {
            return true;
        }
        if (baseline != null && entity.getLastValue() != null && baseline.stdDev() > 0.001) {
            double zFromBaselineTarget = Math.abs(entity.getLastValue() - baseline.target()) / baseline.stdDev();
            if (zFromBaselineTarget > 20.0) {
                return true;
            }
        }
        return false;
    }

    private ScrapedCandidate evaluateAndNormalizeCandidate(
            String canonicalName,
            String rawName,
            Double lastVal,
            Double prevVal,
            Double highVal,
            Double lowVal,
            String rawUnit,
            String sitePeriodRaw,
            String currency,
            OmniIndicatorRegistry.IndicatorSpec spec,
            OmniMacroSeederAndValidator.BaselineIndicatorRecord baseline) {

        if (lastVal == null) return null;

        String rawLower = rawName.toLowerCase().trim();
        String unitLower = rawUnit != null ? rawUnit.toLowerCase().trim() : "";
        String expectedUnit = spec.unit();

        int score = 0;
        if (rawLower.equals(canonicalName.toLowerCase())) score += 250;

        if ("%".equals(expectedUnit)) {
            boolean isPctUnit = unitLower.contains("percent") || unitLower.equals("%");
            if (isPctUnit) {
                // Prevent MoM rates from stealing YoY indicator slots when YoY rows exist
                if (canonicalName.endsWith("YoY") || "Core CPI".equals(canonicalName)) {
                    boolean rawLooksMom = rawLower.contains("mom") || rawLower.contains("m/m")
                            || rawLower.equals("average hourly earnings");
                    if (rawLooksMom && !(("CAD".equals(currency) || "GBP".equals(currency)) && "GDP Growth YoY".equals(canonicalName) && rawLower.contains("gdp"))) {
                        return null;
                    }
                }
                if ("Wage Growth YoY".equals(canonicalName) && rawLower.equals("wage growth")) score += 200;
                if ("Core CPI".equals(canonicalName) && rawLower.contains("core inflation rate")) score += 200;
                if ("PPI YoY".equals(canonicalName) && rawLower.contains("producer prices change")) score += 200;
                if ("CPI YoY".equals(canonicalName) && rawLower.equals("inflation rate")) score += 200;
                if ("GDP Growth YoY".equals(canonicalName) && rawLower.equals("gdp annual growth rate")) score += 200;
                if ("GDP Growth QoQ".equals(canonicalName) && rawLower.equals("gdp growth rate")) score += 200;
                if ("Services Inflation".equals(canonicalName) && rawLower.equals("services inflation")) score += 200;
                if ("Current Account to GDP".equals(canonicalName) && rawLower.contains("to gdp")) score += 200;

                return new ScrapedCandidate(canonicalName, rawName, lastVal, prevVal, highVal, lowVal,
                        "%", sitePeriodRaw, 1000 + score, false);
            }

            // Convert Money Supply M1 monthly stock level (Million/Billion) cleanly into MoM % change
            if ("M1 MoM".equals(canonicalName)
                    && (unitLower.contains("million") || unitLower.contains("billion"))
                    && prevVal != null && Math.abs(prevVal) > 1e-6) {
                double momPct = Math.round(((lastVal - prevVal) / Math.abs(prevVal)) * 10000.0) / 100.0;
                if (Math.abs(momPct) <= 25.0) {
                    return new ScrapedCandidate(canonicalName, rawName, momPct, null, null, null,
                            "%", sitePeriodRaw, 400 + score, true);
                }
            }

            return null;
        }

        if ("Index".equals(expectedUnit)) {
            boolean badUnit = unitLower.contains("percent") || unitLower.equals("%")
                    || unitLower.contains("billion") || unitLower.contains("million")
                    || unitLower.contains("thousand");
            if (badUnit) return null;

            if (rawLower.equals("leading economic index")) score += 200;
            else if (rawLower.contains("composite leading indicator")) score += 100;
            if (rawLower.equals("business confidence") || rawLower.equals("consumer confidence")) score += 200;
            if (rawLower.equals("terms of trade")) score += 250;

            return new ScrapedCandidate(canonicalName, rawName, lastVal, prevVal, highVal, lowVal,
                    "Index", sitePeriodRaw, 1000 + score, false);
        }

        if ("K".equals(expectedUnit)) {
            if ("Employment Change".equals(canonicalName) && lowVal != null && lowVal > 0
                    && baseline != null && baseline.low() < 0 && Math.abs(lastVal) > Math.max(500.0, baseline.high() * 2.0)) {
                // Reject cumulative payroll headcount levels (e.g. Switzerland total employment 5,684K) on a change series
                return null;
            }
            if (unitLower.contains("thousand") || unitLower.equals("k")) {
                if (rawLower.equals("job vacancies") || rawLower.equals("non farm payrolls") || rawLower.equals("employment change")) {
                    score += 200;
                }
                return new ScrapedCandidate(canonicalName, rawName, lastVal, prevVal, highVal, lowVal,
                        "K", sitePeriodRaw, 1000 + score, false);
            }
            if ((unitLower.contains("person") || unitLower.contains("unit") || unitLower.isEmpty()) && Math.abs(lastVal) >= 1000.0) {
                double kLast = roundScale(lastVal, 1000.0, 2);
                Double kPrev = prevVal != null ? roundScale(prevVal, 1000.0, 2) : null;
                Double kHigh = highVal != null ? roundScale(highVal, 1000.0, 2) : null;
                Double kLow = lowVal != null ? roundScale(lowVal, 1000.0, 2) : null;
                return new ScrapedCandidate(canonicalName, rawName, kLast, kPrev, kHigh, kLow,
                        "K", sitePeriodRaw, 900 + score, false);
            }
            if ("NZD".equals(currency) && ("Employment Change".equals(canonicalName) || "Job Vacancies".equals(canonicalName))) {
                return new ScrapedCandidate(canonicalName, rawName, lastVal, prevVal, highVal, lowVal,
                        baseline != null ? baseline.unit() : "K", sitePeriodRaw, 650 + score, false);
            }
            return null;
        }

        if ("B".equals(expectedUnit)) {
            if (unitLower.contains("million")) {
                double bLast = roundScale(lastVal, 1000.0, 3);
                Double bPrev = prevVal != null ? roundScale(prevVal, 1000.0, 3) : null;
                Double bHigh = highVal != null ? roundScale(highVal, 1000.0, 3) : null;
                Double bLow = lowVal != null ? roundScale(lowVal, 1000.0, 3) : null;
                return new ScrapedCandidate(canonicalName, rawName, bLast, bPrev, bHigh, bLow,
                        "B", sitePeriodRaw, 1000 + score, false);
            }
            if (unitLower.contains("billion") || unitLower.equals("b")) {
                double divisor = ("JPY".equals(currency) && unitLower.contains("jpy")
                        && baseline != null && Math.abs(baseline.high()) < 100.0) ? 100.0 : 1.0;
                double bLast = roundScale(lastVal, divisor, 3);
                Double bPrev = prevVal != null ? roundScale(prevVal, divisor, 3) : null;
                Double bHigh = highVal != null ? roundScale(highVal, divisor, 3) : null;
                Double bLow = lowVal != null ? roundScale(lowVal, divisor, 3) : null;
                return new ScrapedCandidate(canonicalName, rawName, bLast, bPrev, bHigh, bLow,
                        "B", sitePeriodRaw, 1000 + score, false);
            }
            return null;
        }

        return new ScrapedCandidate(canonicalName, rawName, lastVal, prevVal, highVal, lowVal,
                normalizeUnitString(rawUnit, canonicalName), sitePeriodRaw, 500 + score, false);
    }

    private static double roundScale(double value, double divisor, int decimals) {
        double factor = Math.pow(10, decimals);
        return Math.round((value / divisor) * factor) / factor;
    }

    /**
     * Converts TradingEconomics period strings (e.g., "Nov/26", "Oct/26", "Sep/26", "Aug/26", "Jun/26", "Dec/25")
     * into deterministic UTC publication timestamps based on standard economic release lags.
     */
    public LocalDateTime parseSiteReferencePeriodToReleaseUtc(String periodRaw,
                                                             String canonicalName,
                                                             OmniMacroSeederAndValidator.BaselineIndicatorRecord baseline) {
        return parseSiteReferencePeriodToReleaseUtc(periodRaw, canonicalName, null, baseline);
    }

    public LocalDateTime parseSiteReferencePeriodToReleaseUtc(String periodRaw,
                                                             String canonicalName,
                                                             com.institutional.forex.model.enums.Frequency frequency,
                                                             OmniMacroSeederAndValidator.BaselineIndicatorRecord baseline) {
        LocalDate todayUtc = LocalDate.now(ZoneOffset.UTC);
        if (periodRaw == null || periodRaw.trim().isEmpty()) {
            return LocalDateTime.of(todayUtc.minusDays(baseline != null ? baseline.daysAgoReleased() : 10), LocalTime.of(13, 30));
        }
        try {
            String clean = periodRaw.trim();
            if (clean.matches("[A-Za-z]{3}/\\d{2}")) {
                DateTimeFormatter fmt = DateTimeFormatter.ofPattern("MMM/yy", Locale.ENGLISH);
                YearMonth ym = YearMonth.parse(clean, fmt);
                LocalDate periodEnd = ym.atEndOfMonth();

                int lagDays = 18;
                String lowerName = canonicalName != null ? canonicalName.toLowerCase() : "";
                if (frequency == com.institutional.forex.model.enums.Frequency.DAILY) {
                    lagDays = 1;
                } else if (frequency == com.institutional.forex.model.enums.Frequency.QUARTERLY) {
                    lagDays = 45;
                } else if (lowerName.contains("pmi") || lowerName.contains("confidence")
                        || lowerName.contains("expectations") || lowerName.contains("leading")) {
                    lagDays = 3;
                }

                LocalDate estimatedReleaseDate = periodEnd.plusDays(lagDays);
                if (estimatedReleaseDate.isAfter(todayUtc)) {
                    // Period just ended (e.g. Nov/26 PMI or ongoing Dec/26 rate): anchor deterministically to min(todayUtc, periodEnd)
                    estimatedReleaseDate = !periodEnd.isAfter(todayUtc) ? periodEnd : todayUtc;
                }
                return LocalDateTime.of(estimatedReleaseDate, LocalTime.of(13, 30));
            }
            if (clean.matches("\\d{4}-\\d{2}-\\d{2}")) {
                LocalDate parsed = LocalDate.parse(clean);
                if (parsed.isAfter(todayUtc)) parsed = todayUtc;
                return parsed.atTime(13, 30);
            }
        } catch (Exception ignored) {}
        return LocalDateTime.of(todayUtc.minusDays(baseline != null ? baseline.daysAgoReleased() : 10), LocalTime.of(13, 30));
    }

    private String normalizeUnitString(String rawUnit, String canonicalName) {
        if (rawUnit == null || rawUnit.isEmpty()) return "%";
        String lower = rawUnit.toLowerCase();
        if (lower.contains("percent")) return "%";
        if (lower.contains("point") || lower.contains("index")) return "Index";
        if (lower.contains("thousand")) return "K";
        if (lower.contains("million")) return "M";
        if (lower.contains("billion")) return "B";
        return rawUnit;
    }

    /**
     * Fuzzy Keyword Matching across all 42 institutional indicators.
     */
    public String matchIndicatorFuzzy(String raw, String currency) {
        if (raw == null || raw.trim().isEmpty()) {
            return null;
        }
        String s = raw.toLowerCase().trim();
        if (s.equals("gdp") || s.equals("cpi") || s.equals("cpi s.a") || s.equals("current account")
                || s.equals("building permits") || s.equals("housing starts")
                || s.contains("cfnai") || s.contains("corelogic") || s.contains("real earnings")
                || s.contains("household spending")) {
            return null;
        }

        // 1. Inflation / Prices
        if ((s.matches(".*\\bcore\\b.*")) && (s.contains("mom") || s.contains("month on month") || s.contains("m/m"))
                && (s.contains("cpi") || s.contains("inflation") || s.contains("pce") || s.contains("price"))) return "Core Inflation MoM";
        if ((s.matches(".*\\bcore\\b.*")) && (s.contains("cpi") || s.contains("inflation") || s.contains("pce") || s.contains("consumer price"))) return "Core CPI";
        if ((s.contains("cpi") || s.contains("inflation") || s.contains("consumer price")) && (s.contains("mom") || s.contains("month on month") || s.contains("m/m") || s.contains("monthly"))) return "CPI MoM";
        if (s.contains("inflation expectations")) return "Inflation Expectations";
        if (s.equals("services inflation") || s.equals("rent inflation") || s.contains("services producer price index yoy")) return "Services Inflation";
        if ((s.contains("cpi") || s.contains("inflation") || s.contains("consumer price") || s.contains("hicp"))
                && !s.contains("housing") && !s.contains("food") && !s.contains("energy") && !s.contains("rent") && !s.contains("services")) return "CPI YoY";
        if ((s.contains("ppi") || s.contains("producer price")) && s.contains("mom")) return "PPI MoM";
        if (s.contains("ppi") || s.contains("producer price") || s.contains("producer prices")) return "PPI YoY";

        // 2. Money & Central Bank
        if (s.contains("interbank") || s.contains("sofr") || s.contains("euribor") || s.contains("sonia")
                || s.contains("saron") || s.contains("tonar") || s.contains("libor")
                || s.contains("effective federal funds") || s.contains("short term rate")) return "Interbank Rate";
        if (s.contains("deposit interest rate") || s.contains("standing deposit facility")) return "Deposit Interest Rate";
        if (s.contains("bank lending rate") || s.equals("lending rate")) return "Bank Lending Rate";
        if (s.contains("interest rate") || s.contains("repo rate") || s.contains("cash rate")
                || s.contains("policy rate") || s.contains("deposit facility")
                || s.contains("refinancing") || s.contains("fed funds")
                || (s.contains("bank rate") && !s.contains("interbank"))
                || (s.contains("target rate") && !s.contains("inflation"))) return "Interest Rate";
        if (s.contains("money supply m1") || s.contains("m1 mom") || s.equals("m1")) return "M1 MoM";
        if (s.contains("money supply m2") || s.contains("money supply m3")) return "Money Supply M2 YoY";
        if (s.contains("central bank") && s.contains("balance sheet")) return "CB Balance Sheet YoY";

        // 3. GDP, Business & Activity
        if (s.contains("composite") && s.contains("pmi")) return "Composite PMI";
        if ((s.contains("service") || s.contains("services") || s.contains("non-manufacturing") || s.contains("non manufacturing")) && s.contains("pmi")) return "Services PMI";
        if (s.contains("manufacturing") && s.contains("pmi") && !s.contains("non-manufacturing") && !s.contains("non manufacturing")) return "Manufacturing PMI";
        if (s.equals("gdp growth rate") || s.contains("gdp sales qoq") || s.contains("gdp growth annualized")) return "GDP Growth QoQ";
        if (s.equals("gdp annual growth rate") || s.contains("gdp growth yoy") || s.contains("monthly gdp")) return "GDP Growth YoY";
        if (s.equals("business confidence") || s.contains("zew economic") || s.contains("tankan") || s.contains("nfib business optimism")) return "Business Confidence";
        if (s.equals("industrial production") || s.equals("industrial production yoy")) return "Industrial Production YoY";
        if (s.equals("capacity utilization")) return "Capacity Utilization";
        if (s.equals("leading economic index") || s.equals("composite leading indicator")) return "Leading Economic Index";

        // 4. Labour
        if (s.contains("youth unemployment")) return "Youth Unemployment Rate";
        if ((s.contains("unemployment") || s.contains("jobless rate") || s.contains("harmonised unemployment"))
                && !s.contains("claims") && !s.contains("persons") && !s.contains("expectations")) return "Unemployment Rate";
        if (s.contains("non farm") || s.contains("nonfarm") || s.contains("payrolls") || s.equals("employment change") || s.contains("claimant count")) return "Employment Change";
        if (s.equals("wage growth") || s.contains("wage growth yoy") || s.contains("average hourly earnings yoy")
                || s.contains("negotiated wage growth") || s.contains("employment cost index yoy")) return "Wage Growth YoY";
        if (s.contains("participation rate")) return "Labor Force Participation Rate";
        if (s.equals("employment rate")) return "Employment Rate";
        if (s.equals("job vacancies") || s.equals("job offers") || s.equals("job vacancy rate")) return "Job Vacancies";

        // 5. Trade & Fiscal
        if (s.contains("current account") && s.contains("gdp")) return "Current Account to GDP";
        if (s.equals("balance of trade") || s.equals("trade balance")) return "Balance of Trade";
        if (s.equals("terms of trade")) return "Terms of Trade";
        if (s.contains("government debt to gdp")) return "Government Debt to GDP";
        if (s.equals("government budget") || s.contains("government budget to gdp")) return "Government Budget to GDP";

        // 6. Consumer & Housing
        if (s.contains("consumer confidence") || s.contains("consumer sentiment") || s.contains("consumer climate")) return "Consumer Confidence";
        if (s.contains("retail sales") && s.contains("mom")) return "Retail Sales MoM";
        if (s.contains("retail sales") && (s.contains("yoy") || s.contains("annual"))) return "Retail Sales YoY";
        if (s.equals("building permits mom") || s.equals("building approvals mom") || s.equals("housing starts yoy") || s.equals("housing starts mom")) return "Building Permits MoM";
        if (s.equals("house price index yoy") || s.equals("residential property prices") || s.contains("nationwide housing prices yoy")) return "House Price Index YoY";
        if (s.equals("personal savings") || s.equals("personal savings rate")) return "Personal Savings Rate";

        return null;
    }

    @Transactional
    public int scrapeEconomicCalendar() {
        String baseUrl = appProperties.getEndpoints().getTradingEconomicsBaseUrl();
        String url = baseUrl + "/calendar";
        log.info("[TE Calendar Scraper] Starting calendar extraction -> {}", url);

        int eventsProcessed = 0;
        try {
            Document doc = networkClient.fetchDocument(url);
            Elements rows = doc.select("table#calendar tr, table.table tr");

            String currentDateStr = LocalDate.now().toString();

            for (Element row : rows) {
                Element dateHeader = row.selectFirst("th, td.calendar-date");
                if (dateHeader != null && !dateHeader.text().trim().isEmpty()) {
                    String parsedDate = parseCalendarDateHeader(dateHeader.text().trim());
                    if (parsedDate != null) {
                        currentDateStr = parsedDate;
                    }
                    continue;
                }

                Elements cells = row.select("td");
                if (cells.size() < 4) {
                    continue;
                }

                String countryText = cells.get(1).text().trim();
                String currency = resolveCurrencyFromCountryOrText(countryText);
                if (currency == null) {
                    continue;
                }

                String timeText = cells.get(0).text().trim();
                LocalTime eventTime = parseTimeSafe(timeText);
                LocalDateTime exactUtc = buildUtcDateTime(currentDateStr, eventTime);

                Element eventLink = cells.select("a.calendar-event, a").first();
                String eventName = eventLink != null ? eventLink.text().trim() : cells.get(2).text().trim();
                if (eventName.isEmpty()) {
                    continue;
                }

                String mappedIndicator = indicatorRegistry.matchStandardIndicator(eventName, currency);
                if (mappedIndicator == null) {
                    mappedIndicator = matchIndicatorFuzzy(eventName, currency);
                }

                ImpactLevel impact = resolveImpactLevelFromElement(row);

                Double actual = parseCellDouble(row, "actual", 3, cells);
                Double previous = parseCellDouble(row, "previous", 4, cells);
                Double consensus = parseCellDouble(row, "consensus", 5, cells);
                Double forecast = parseCellDouble(row, "forecast", 6, cells);

                String eventId = "te_" + currency.toLowerCase() + "_" + currentDateStr.replace("-", "") + "_"
                        + sanitizeId(eventName);

                EconomicEventEntity event = economicEventRepository.findByEventId(eventId)
                        .orElse(new EconomicEventEntity(eventId, currency,
                                indicatorRegistry.getCountryMetadata(currency).iso2Code(),
                                eventName, currentDateStr, timeText, exactUtc, impact));

                event.setMappedStandardIndicator(mappedIndicator);
                event.setImpact(impact);
                if (exactUtc != null) event.setExactEventTimestampUtc(exactUtc);
                if (timeText != null && !timeText.isEmpty()) event.setTimeUtc(timeText);
                if (actual != null) event.setActual(actual);
                if (previous != null) event.setPrevious(previous);
                if (consensus != null) event.setConsensus(consensus);
                if (forecast != null) event.setForecast(forecast);

                calendarFilterAndNormalizer.classifyAndNormalize(event);

                economicEventRepository.save(event);
                eventsProcessed++;
            }

            log.info("[TE Calendar Scraper Finished] Successfully processed {} calendar events", eventsProcessed);
        } catch (Exception ex) {
            log.error("[TE Calendar Scraper Error] Failed parsing calendar: {}", ex.getMessage(), ex);
        }

        return eventsProcessed;
    }

    private ImpactLevel resolveImpactLevelFromElement(Element row) {
        String html = row.html().toLowerCase();
        if (html.contains("star-3") || html.contains("bull3") || html.contains("star3") || html.contains("importance-high")) {
            return ImpactLevel.HIGH;
        }
        if (html.contains("star-2") || html.contains("bull2") || html.contains("star2") || html.contains("importance-med")) {
            return ImpactLevel.MED;
        }
        if (html.contains("star-1") || html.contains("bull1") || html.contains("star1") || html.contains("importance-low")) {
            return ImpactLevel.LOW;
        }
        return ImpactLevel.NONE;
    }

    private Double parseCellDouble(Element row, String classOrIdKeyword, int defaultIndex, Elements cells) {
        Element el = row.selectFirst("[id*=" + classOrIdKeyword + "], [class*=" + classOrIdKeyword + "]");
        if (el != null) {
            Double val = parseDoubleSafe(el.text());
            if (val != null) return val;
        }
        if (cells.size() > defaultIndex) {
            return parseDoubleSafe(cells.get(defaultIndex).text());
        }
        return null;
    }

    public static Double parseDoubleSafe(String raw) {
        if (raw == null) return null;
        String cleaned = raw.replaceAll("[^0-9.\\-]", "").trim();
        if (cleaned.isEmpty() || cleaned.equals("-") || cleaned.equals(".")) {
            return null;
        }
        try {
            return Double.parseDouble(cleaned);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private LocalTime parseTimeSafe(String timeText) {
        if (timeText == null || timeText.trim().isEmpty() || timeText.equalsIgnoreCase("all day")) {
            return LocalTime.of(0, 0);
        }
        try {
            String clean = timeText.trim().toUpperCase();
            if (clean.contains("AM") || clean.contains("PM")) {
                DateTimeFormatter dtf = DateTimeFormatter.ofPattern("h:mm a", Locale.ENGLISH);
                return LocalTime.parse(clean, dtf);
            } else if (clean.matches("\\d{1,2}:\\d{2}")) {
                return LocalTime.parse(clean);
            }
        } catch (Exception ignored) {}
        return LocalTime.of(0, 0);
    }

    private LocalDateTime buildUtcDateTime(String dateStr, LocalTime time) {
        try {
            LocalDate date = LocalDate.parse(dateStr);
            return LocalDateTime.of(date, time != null ? time : LocalTime.MIDNIGHT);
        } catch (Exception e) {
            return LocalDateTime.now();
        }
    }

    private String parseCalendarDateHeader(String header) {
        try {
            if (header.matches("\\d{4}-\\d{2}-\\d{2}")) {
                return header;
            }
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("EEEE MMMM dd yyyy", Locale.ENGLISH);
            LocalDate d = LocalDate.parse(header, formatter);
            return d.toString();
        } catch (Exception ignored) {
            return LocalDate.now().toString();
        }
    }

    private String resolveCurrencyFromCountryOrText(String text) {
        if (text == null) return null;
        String clean = text.toUpperCase();
        for (String ccy : indicatorRegistry.getSupportedCurrencies()) {
            if (clean.contains(ccy)) {
                return ccy;
            }
            OmniIndicatorRegistry.CountryMetadata meta = indicatorRegistry.getCountryMetadata(ccy);
            if (meta != null) {
                if (clean.contains(meta.countryName().toUpperCase()) || clean.contains(meta.iso2Code().toUpperCase())) {
                    return ccy;
                }
                for (String alias : meta.aliases()) {
                    if (clean.contains(alias.toUpperCase())) {
                        return ccy;
                    }
                }
            }
        }
        return null;
    }

    private String sanitizeId(String name) {
        return name.toLowerCase().replaceAll("[^a-z0-9]", "_").replaceAll("_+", "_");
    }
}
