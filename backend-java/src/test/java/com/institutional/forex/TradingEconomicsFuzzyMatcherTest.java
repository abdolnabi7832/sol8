package com.institutional.forex;

import com.institutional.forex.config.AppProperties;
import com.institutional.forex.engine.network.StealthNetworkClient;
import com.institutional.forex.engine.scraper.TradingEconomicsScraperService;
import com.institutional.forex.model.entity.MacroIndicatorEntity;
import com.institutional.forex.model.enums.Frequency;
import com.institutional.forex.registry.OmniIndicatorRegistry;
import com.institutional.forex.registry.OmniMacroSeederAndValidator;
import com.institutional.forex.repository.EconomicEventRepository;
import com.institutional.forex.repository.MacroIndicatorRepository;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.when;

@DisplayName("TradingEconomics Fuzzy Matcher Tests")
class TradingEconomicsFuzzyMatcherTest {

    private TradingEconomicsScraperService scraperService;

    @BeforeEach
    void setUp() {
        scraperService = new TradingEconomicsScraperService(null, null, null, null, null, null);
    }

    @Test
    @DisplayName("Should fuzzy match regional inflation and CPI strings")
    void shouldMatchInflationVariants() {
        assertEquals("CPI YoY", scraperService.matchIndicatorFuzzy("Inflation Rate", "USD"));
        assertEquals("CPI YoY", scraperService.matchIndicatorFuzzy("Consumer Price Index (CPI)", "EUR"));
        assertEquals("CPI YoY", scraperService.matchIndicatorFuzzy("Harmonised Inflation Rate YoY", "EUR"));
        assertEquals("CPI MoM", scraperService.matchIndicatorFuzzy("Inflation Rate MoM", "USD"));
        assertEquals("CPI MoM", scraperService.matchIndicatorFuzzy("CPI Month on Month", "GBP"));
        assertEquals("Core CPI", scraperService.matchIndicatorFuzzy("Core Inflation Rate YoY", "USD"));
        assertEquals("Core CPI", scraperService.matchIndicatorFuzzy("Core Consumer Prices", "CAD"));
        assertEquals("PPI YoY", scraperService.matchIndicatorFuzzy("Producer Price Index (PPI) YoY", "USD"));
    }

    @Test
    @DisplayName("Should fuzzy match Central Bank and Money indicators")
    void shouldMatchMoneyVariants() {
        assertEquals("Interest Rate", scraperService.matchIndicatorFuzzy("Deposit Facility Rate", "EUR"));
        assertEquals("Interest Rate", scraperService.matchIndicatorFuzzy("Overnight Target Rate", "CAD"));
        assertEquals("Interest Rate", scraperService.matchIndicatorFuzzy("Cash Rate Target", "AUD"));
        assertEquals("Interbank Rate", scraperService.matchIndicatorFuzzy("Effective Federal Funds Rate SOFR", "USD"));
        assertEquals("Interbank Rate", scraperService.matchIndicatorFuzzy("Euro Short-Term Rate Euribor", "EUR"));
        assertEquals("M1 MoM", scraperService.matchIndicatorFuzzy("Money Supply M1", "USD"));
        assertEquals("CB Balance Sheet YoY", scraperService.matchIndicatorFuzzy("Central Bank Total Balance Sheet", "USD"));
    }

    @Test
    @DisplayName("Should fuzzy match Labour and PMI indicators")
    void shouldMatchLabourAndPmis() {
        assertEquals("Unemployment Rate", scraperService.matchIndicatorFuzzy("Harmonised Unemployment Rate", "EUR"));
        assertEquals("Unemployment Rate", scraperService.matchIndicatorFuzzy("Jobless Rate", "GBP"));
        assertEquals("Employment Change", scraperService.matchIndicatorFuzzy("Non Farm Payrolls Change", "USD"));
        assertEquals("Employment Change", scraperService.matchIndicatorFuzzy("Claimant Count Change", "GBP"));
        assertEquals("Wage Growth YoY", scraperService.matchIndicatorFuzzy("Average Hourly Earnings YoY", "USD"));
        assertEquals("Manufacturing PMI", scraperService.matchIndicatorFuzzy("S&P Global Manufacturing PMI", "USD"));
        assertEquals("Services PMI", scraperService.matchIndicatorFuzzy("ISM Non-Manufacturing Services PMI", "USD"));
        assertEquals("Composite PMI", scraperService.matchIndicatorFuzzy("Composite PMI Flash", "EUR"));
    }

    @Test
    @DisplayName("Should reject unit-mismatched level rows and select unit-compatible percentage/scaled values")
    void shouldPreventLevelContaminationAndNormalizeUnits() throws Exception {
        OmniIndicatorRegistry registry = new OmniIndicatorRegistry();
        assertNull(registry.matchStandardIndicator("GDP", "USD"));
        assertNull(registry.matchStandardIndicator("Current Account", "USD"));
        assertNull(registry.matchStandardIndicator("CFNAI Personal Consumption and Housing Index", "USD"));
        assertNull(registry.matchStandardIndicator("Overnight Reverse Repo", "USD"));
        assertNull(registry.matchStandardIndicator("Banks Balance Sheet", "USD"));
        assertNull(registry.matchStandardIndicator("Employed Persons", "USD"));
        assertNull(registry.matchStandardIndicator("Initial Jobless Claims", "USD"));
        assertNull(registry.matchStandardIndicator("Durable Goods Orders", "USD"));
        assertNull(registry.matchStandardIndicator("CoreLogic Dwelling Prices MoM", "AUD"));
        assertNull(scraperService.matchIndicatorFuzzy("CoreLogic Dwelling Prices MoM", "AUD"));
        assertNull(registry.matchStandardIndicator("Industrial Production m/m", "GBP"));
        assertEquals("Core Inflation MoM", registry.matchStandardIndicator("Core CPI m/m", "USD"));
        assertEquals("Business Confidence", registry.matchStandardIndicator("Ivey PMI", "CAD"));

        // Verify deterministic period parsing (Sep/26 -> Oct/26, never shifting forward dynamically)
        var usdCpiBaseline = OmniMacroSeederAndValidator.getBaseline("USD", "CPI YoY");
        LocalDateTime sepRelease = scraperService.parseSiteReferencePeriodToReleaseUtc(
                "Sep/26", "CPI YoY", Frequency.MONTHLY, usdCpiBaseline);
        assertEquals(LocalDate.of(2026, 10, 18), sepRelease.toLocalDate());

        // Mock TE HTML table containing conflicting Index/Million/MoM rows alongside clean %/scaled rows
        StealthNetworkClient mockNet = Mockito.mock(StealthNetworkClient.class);
        MacroIndicatorRepository mockRepo = Mockito.mock(MacroIndicatorRepository.class);
        EconomicEventRepository mockEvents = Mockito.mock(EconomicEventRepository.class);
        AppProperties props = new AppProperties();

        Map<String, MacroIndicatorEntity> store = new HashMap<>();
        when(mockRepo.findByCurrencyAndIndicatorName(anyString(), anyString()))
                .thenAnswer(inv -> Optional.ofNullable(store.get(inv.getArgument(0) + ":" + inv.getArgument(1))));
        when(mockRepo.save(any(MacroIndicatorEntity.class)))
                .thenAnswer(inv -> {
                    MacroIndicatorEntity e = inv.getArgument(0);
                    store.put(e.getCurrency() + ":" + e.getIndicatorName(), e);
                    return e;
                });

        String usHtml = """
                <html><body><table class="table">
                  <tr><td>GDP</td><td>30770</td><td>29298</td><td>30770</td><td>542</td><td>USD Billion</td><td>Dec/25</td></tr>
                  <tr><td>Core Consumer Prices</td><td>340</td><td>339</td><td>340</td><td>28.5</td><td>points</td><td>Oct/26</td></tr>
                  <tr><td>Core Inflation Rate</td><td>2.6</td><td>2.4</td><td>13.6</td><td>0</td><td>percent</td><td>Sep/26</td></tr>
                  <tr><td>Producer Prices</td><td>160</td><td>160</td><td>160</td><td>100</td><td>points</td><td>Oct/26</td></tr>
                  <tr><td>Producer Prices Change</td><td>6.5</td><td>6.3</td><td>19.57</td><td>-6.86</td><td>percent</td><td>Oct/26</td></tr>
                  <tr><td>Average Hourly Earnings</td><td>0.4</td><td>0.3</td><td>4.6</td><td>-1.1</td><td>percent</td><td>Oct/26</td></tr>
                  <tr><td>Wage Growth</td><td>4.08</td><td>3.96</td><td>15.56</td><td>-6.12</td><td>percent</td><td>Oct/26</td></tr>
                  <tr><td>Money Supply M1</td><td>20167</td><td>20062</td><td>20735</td><td>139</td><td>USD Billion</td><td>Oct/26</td></tr>
                  <tr><td>Banks Balance Sheet</td><td>26233</td><td>26126</td><td>26233</td><td>698</td><td>USD Billion</td><td>Nov/26</td></tr>
                  <tr><td>Overnight Reverse Repo</td><td>0.24</td><td>0.35</td><td>2554</td><td>0</td><td>USD Billion</td><td>Nov/26</td></tr>
                  <tr><td>Services Inflation</td><td>3.2</td><td>3.1</td><td>18.09</td><td>0.57</td><td>Percent</td><td>Sep/26</td></tr>
                </table></body></html>
                """;
        String audHtml = """
                <html><body><table class="table">
                  <tr><td>Balance of Trade</td><td>2826</td><td>184</td><td>19113</td><td>-3297</td><td>AUD Million</td><td>Sep/26</td></tr>
                </table></body></html>
                """;
        when(mockNet.fetchDocument("https://tradingeconomics.com/united-states/indicators"))
                .thenReturn(Jsoup.parse(usHtml));
        when(mockNet.fetchDocument("https://tradingeconomics.com/australia/indicators"))
                .thenReturn(Jsoup.parse(audHtml));

        TradingEconomicsScraperService fullScraper = new TradingEconomicsScraperService(
                mockNet, registry, mockRepo, mockEvents, null, props);

        fullScraper.scrapeIndicatorsForCurrency("USD");
        fullScraper.scrapeIndicatorsForCurrency("AUD");

        assertEquals(2.6, store.get("USD:Core CPI").getLastValue(), 0.001);
        assertEquals("%", store.get("USD:Core CPI").getUnit());
        assertEquals(6.5, store.get("USD:PPI YoY").getLastValue(), 0.001);
        assertEquals("%", store.get("USD:PPI YoY").getUnit());
        assertEquals(4.08, store.get("USD:Wage Growth YoY").getLastValue(), 0.001);
        assertEquals(0.52, store.get("USD:M1 MoM").getLastValue(), 0.01);
        assertEquals("%", store.get("USD:M1 MoM").getUnit());
        assertEquals(3.2, store.get("USD:Services Inflation").getLastValue(), 0.001);
        assertFalse(store.containsKey("USD:Deposit Interest Rate"));
        assertFalse(store.containsKey("USD:CB Balance Sheet YoY"));
        assertEquals(2.826, store.get("AUD:Balance of Trade").getLastValue(), 0.001);
        assertEquals("B", store.get("AUD:Balance of Trade").getUnit());
    }
}
