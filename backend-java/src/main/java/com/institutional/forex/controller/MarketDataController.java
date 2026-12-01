package com.institutional.forex.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.Collections;
import java.util.List;
import java.util.Map;

/**
 * MarketDataController: Serves real MT5 candlestick history, live spot rates,
 * and market telemetry to the frontend workstation and strategy engines.
 */
@RestController
@RequestMapping("/api/v1/market")
public class MarketDataController {

    private static final Logger log = LoggerFactory.getLogger(MarketDataController.class);
    private static final String CANDLES_PATH = "./data/Excel_Logs/mt5_candles.json";
    private static final String MT5_DAEMON_URL = "http://127.0.0.1:8085/api/mt5/all_candles";

    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    public MarketDataController(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .build();
    }

    @GetMapping("/candles")
    public ResponseEntity<Map<String, Object>> getAllCandles() {
        // 1. Try reading from active local JSON cache
        File file = new File(CANDLES_PATH);
        if (file.exists() && file.length() > 100) {
            try {
                @SuppressWarnings("unchecked")
                Map<String, Object> data = objectMapper.readValue(file, Map.class);
                Map<?, ?> candles = (Map<?, ?>) data.get("candles");
                if (candles != null && !candles.isEmpty()) {
                    return ResponseEntity.ok(data);
                }
            } catch (Exception e) {
                log.warn("[MarketData] Error reading {}: {}", CANDLES_PATH, e.getMessage());
            }
        }

        // 2. Fallback: Query MT5 Python daemon on port 8085
        try {
            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create(MT5_DAEMON_URL))
                    .timeout(Duration.ofSeconds(4))
                    .GET()
                    .build();
            HttpResponse<String> resp = httpClient.send(req, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() == 200) {
                @SuppressWarnings("unchecked")
                Map<String, Object> data = objectMapper.readValue(resp.body(), Map.class);
                return ResponseEntity.ok(data);
            }
        } catch (Exception ignored) {}

        return ResponseEntity.ok(Collections.emptyMap());
    }

    @GetMapping("/prices")
    public ResponseEntity<Map<String, Object>> getLivePrices() {
        File file = new File(CANDLES_PATH);
        if (file.exists() && file.length() > 100) {
            try {
                @SuppressWarnings("unchecked")
                Map<String, Object> data = objectMapper.readValue(file, Map.class);
                @SuppressWarnings("unchecked")
                Map<String, Object> rates = (Map<String, Object>) data.get("rates");
                if (rates != null && !rates.isEmpty()) {
                    return ResponseEntity.ok(rates);
                }
            } catch (Exception ignored) {}
        }
        return ResponseEntity.ok(Collections.emptyMap());
    }

    @GetMapping("/candles/{pair}")
    public ResponseEntity<Object> getPairCandles(
            @PathVariable String pair,
            @RequestParam(required = false, defaultValue = "D1") String timeframe,
            @RequestParam(required = false, defaultValue = "60") int count) {
        
        // 1. Check local cache first for D1, H4, H1, and M15
        File file = new File(CANDLES_PATH);
        if (file.exists() && file.length() > 100) {
            try {
                @SuppressWarnings("unchecked")
                Map<String, Object> data = objectMapper.readValue(file, Map.class);
                String tfUpper = timeframe.toUpperCase();
                String mapKey = "D1".equals(tfUpper) ? "candles"
                        : ("H4".equals(tfUpper) ? "candles_h4"
                        : ("H1".equals(tfUpper) ? "candles_h1"
                        : ("M15".equals(tfUpper) ? "candles_m15" : null)));
                if (mapKey != null) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> candlesMap = (Map<String, Object>) data.get(mapKey);
                    if (candlesMap != null && candlesMap.containsKey(pair.toUpperCase())) {
                        Object listObj = candlesMap.get(pair.toUpperCase());
                        if (listObj instanceof java.util.List<?> list && !list.isEmpty() && list.size() >= Math.min(count, 1000)) {
                            int from = Math.max(0, list.size() - count);
                            return ResponseEntity.ok(list.subList(from, list.size()));
                        }
                    }
                }
            } catch (Exception ignored) {}
        }

        // 2. Query MT5 daemon for real/live timeframe candles (dynamic fallback)
        try {
            String daemonUrl = "http://127.0.0.1:8085/api/mt5/candles?symbol=" + pair.toUpperCase() 
                    + "&timeframe=" + timeframe.toUpperCase() + "&count=" + count;
            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create(daemonUrl))
                    .timeout(Duration.ofSeconds(8))
                    .GET()
                    .build();
            HttpResponse<String> resp = httpClient.send(req, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() == 200) {
                Object data = objectMapper.readValue(resp.body(), Object.class);
                return ResponseEntity.ok(data);
            }
        } catch (Exception ignored) {}

        return ResponseEntity.ok(Collections.emptyList());
    }

    @PostMapping("/mt5/order")
    public ResponseEntity<?> executeMt5Order(@RequestBody(required = false) Map<String, Object> req,
                                             @RequestParam(required = false) String symbol,
                                             @RequestParam(required = false) String action,
                                             @RequestParam(required = false) Double volume,
                                             @RequestParam(required = false) Double sl_pips,
                                             @RequestParam(required = false) Double tp_pips) {
        Map<String, Object> body = (req != null) ? new java.util.HashMap<>(req) : new java.util.HashMap<>();
        if (symbol != null && !symbol.isBlank()) body.put("symbol", symbol);
        if (action != null && !action.isBlank()) body.put("action", action);
        if (volume != null) body.put("volume", volume);
        if (sl_pips != null) body.put("sl_pips", sl_pips);
        if (tp_pips != null) body.put("tp_pips", tp_pips);

        String sym = (String) body.getOrDefault("symbol", "EURUSD");
        String act = (String) body.getOrDefault("action", "BUY");
        Number vol = (Number) body.getOrDefault("volume", 0.01);
        Number sl = (Number) body.get("sl_pips");
        Number tp = (Number) body.get("tp_pips");

        try {
            String url = String.format(java.util.Locale.US, "http://127.0.0.1:8085/api/mt5/order?symbol=%s&action=%s&volume=%.2f",
                    URLEncoder.encode(sym, StandardCharsets.UTF_8),
                    URLEncoder.encode(act, StandardCharsets.UTF_8),
                    vol.doubleValue());
            if (sl != null && sl.doubleValue() > 0) url += "&sl_pips=" + sl.doubleValue();
            if (tp != null && tp.doubleValue() > 0) url += "&tp_pips=" + tp.doubleValue();

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .timeout(Duration.ofSeconds(25))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(body)))
                    .build();
            HttpResponse<String> resp = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() == 200) {
                @SuppressWarnings("unchecked")
                Map<String, Object> resMap = objectMapper.readValue(resp.body(), Map.class);
                return ResponseEntity.ok(resMap);
            }
            try {
                @SuppressWarnings("unchecked")
                Map<String, Object> errMap = objectMapper.readValue(resp.body(), Map.class);
                return ResponseEntity.status(resp.statusCode()).body(errMap);
            } catch (Exception ignored) {
                return ResponseEntity.status(resp.statusCode()).body(Map.of("success", false, "error", resp.body()));
            }
        } catch (Exception e) {
            log.error("[MT5 Order Proxy Error] {}", e.getMessage());
            return ResponseEntity.status(502).body(Map.of(
                    "success", false,
                    "error", "خطا در ارتباط با سرور متاتریدر ۵: " + (e.getMessage() != null ? e.getMessage() : "Timeout")
            ));
        }
    }

    @GetMapping("/mt5/status")
    public ResponseEntity<Map<String, Object>> getMt5Status() {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("http://127.0.0.1:8085/api/mt5/status"))
                    .timeout(Duration.ofSeconds(5))
                    .GET()
                    .build();
            HttpResponse<String> resp = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() == 200) {
                @SuppressWarnings("unchecked")
                Map<String, Object> resMap = objectMapper.readValue(resp.body(), Map.class);
                return ResponseEntity.ok(resMap);
            }
        } catch (Exception e) {
            log.warn("[MT5 Status Proxy Error] {}", e.getMessage());
        }
        String fallbackLogin = readStoredMt5Login();
        return ResponseEntity.ok(Map.of("connected", false, "mode", "STANDBY_WARMING_UP", "login", fallbackLogin, "balance", 100.0, "equity", 100.0, "leverage", 500));
    }

    @GetMapping("/mt5/config")
    public ResponseEntity<?> getMt5Config() {
        return proxyGetFromDaemon("http://127.0.0.1:8085/api/mt5/config", 6);
    }

    @PostMapping("/mt5/config")
    public ResponseEntity<?> updateMt5Config(@RequestBody(required = false) Map<String, Object> body) {
        return proxyPostToDaemon("http://127.0.0.1:8085/api/mt5/config", body, 25);
    }

    @PostMapping("/mt5/connect")
    public ResponseEntity<?> connectMt5(@RequestBody(required = false) Map<String, Object> body) {
        return proxyPostToDaemon("http://127.0.0.1:8085/api/mt5/connect", body, 25);
    }

    @GetMapping("/mt5/deals")
    public ResponseEntity<?> getMt5Deals(@RequestParam(required = false, defaultValue = "90") int days) {
        return proxyGetFromDaemon("http://127.0.0.1:8085/api/mt5/deals?days=" + days, 10);
    }

    @PostMapping("/mt5/journal/sync")
    public ResponseEntity<?> syncMt5JournalToDb(@RequestBody(required = false) Map<String, Object> body) {
        return proxyPostToDaemon("http://127.0.0.1:8085/api/mt5/journal/sync", body, 15);
    }

    private String readStoredMt5Login() {
        try {
            File f = new File("./data/Excel_Logs/mt5_credentials.json");
            if (f.exists()) {
                @SuppressWarnings("unchecked")
                Map<String, Object> cfg = objectMapper.readValue(f, Map.class);
                Object l = cfg.get("login");
                if (l != null && !String.valueOf(l).isBlank()) return String.valueOf(l).trim();
            }
        } catch (Exception ignored) {}
        return System.getenv().getOrDefault("MT5_LOGIN", "57452535486");
    }

    private ResponseEntity<?> proxyGetFromDaemon(String targetUrl, int timeoutSec) {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(targetUrl))
                    .timeout(Duration.ofSeconds(timeoutSec))
                    .GET()
                    .build();
            HttpResponse<String> resp = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            return ResponseEntity.status(resp.statusCode())
                    .header("Content-Type", "application/json")
                    .body(resp.body());
        } catch (Exception e) {
            return ResponseEntity.status(502).body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    @GetMapping("/mt5/debug")
    public ResponseEntity<?> getMt5Debug() {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("http://127.0.0.1:8085/api/mt5/debug"))
                    .timeout(Duration.ofSeconds(8))
                    .GET()
                    .build();
            HttpResponse<String> resp = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            return ResponseEntity.status(resp.statusCode())
                    .header("Content-Type", "application/json")
                    .body(resp.body());
        } catch (Exception e) {
            return ResponseEntity.status(502).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/mt5/positions")
    public ResponseEntity<List<Object>> getMt5Positions() {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("http://127.0.0.1:8085/api/mt5/positions"))
                    .timeout(Duration.ofSeconds(5))
                    .GET()
                    .build();
            HttpResponse<String> resp = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() == 200) {
                @SuppressWarnings("unchecked")
                List<Object> posList = objectMapper.readValue(resp.body(), List.class);
                return ResponseEntity.ok(posList);
            }
        } catch (Exception ignored) {}
        return ResponseEntity.ok(List.of());
    }

    @PostMapping("/mt5/close")
    public ResponseEntity<?> closeMt5Order(@RequestBody(required = false) Map<String, Object> body,
                                           @RequestParam(required = false) Long ticket,
                                           @RequestParam(required = false) String reason) {
        try {
            Map<String, Object> payload = new java.util.HashMap<>();
            if (body != null) {
                payload.putAll(body);
            }
            if (ticket != null) payload.put("ticket", ticket);
            if (reason != null) payload.put("reason", reason);

            String jsonPayload = objectMapper.writeValueAsString(payload);
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("http://127.0.0.1:8085/api/mt5/close"))
                    .timeout(Duration.ofSeconds(25))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(jsonPayload))
                    .build();
            HttpResponse<String> resp = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            return ResponseEntity.status(resp.statusCode())
                    .header("Content-Type", "application/json")
                    .body(resp.body());
        } catch (Exception e) {
            log.error("[MT5 Close Proxy Error] {}", e.getMessage());
            return ResponseEntity.status(500).body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    @PostMapping("/mt5/bridge/poll")
    public ResponseEntity<?> bridgePoll(@RequestBody(required = false) Map<String, Object> body) {
        return proxyPostToDaemon("http://127.0.0.1:8085/api/mt5/bridge/poll", body);
    }

    @PostMapping("/mt5/bridge/result")
    public ResponseEntity<?> bridgeResult(@RequestBody(required = false) Map<String, Object> body) {
        return proxyPostToDaemon("http://127.0.0.1:8085/api/mt5/bridge/result", body);
    }

    @GetMapping("/mt5/autopilot")
    public ResponseEntity<?> getAutopilotStatus() {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("http://127.0.0.1:8085/api/mt5/autopilot"))
                    .timeout(Duration.ofSeconds(6))
                    .GET()
                    .build();
            HttpResponse<String> resp = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            return ResponseEntity.status(resp.statusCode())
                    .header("Content-Type", "application/json")
                    .body(resp.body());
        } catch (Exception e) {
            return ResponseEntity.status(502).body(Map.of("success", false, "error", e.getMessage()));
        }
    }

    @PostMapping("/mt5/autopilot/toggle")
    public ResponseEntity<?> toggleAutopilot() {
        return proxyPostToDaemon("http://127.0.0.1:8085/api/mt5/toggle-autopilot", Map.of());
    }

    @PostMapping("/mt5/autopilot/scan")
    public ResponseEntity<?> scanAutopilotNow() {
        return proxyPostToDaemon("http://127.0.0.1:8085/api/mt5/autopilot/scan", Map.of());
    }

    private ResponseEntity<?> proxyPostToDaemon(String targetUrl, Map<String, Object> body) {
        return proxyPostToDaemon(targetUrl, body, 10);
    }

    private ResponseEntity<?> proxyPostToDaemon(String targetUrl, Map<String, Object> body, int timeoutSec) {
        try {
            String jsonPayload = objectMapper.writeValueAsString(body != null ? body : Map.of());
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(targetUrl))
                    .timeout(Duration.ofSeconds(timeoutSec))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(jsonPayload))
                    .build();
            HttpResponse<String> resp = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            return ResponseEntity.status(resp.statusCode())
                    .header("Content-Type", "application/json")
                    .body(resp.body());
        } catch (Exception e) {
            return ResponseEntity.status(502).body(Map.of("success", false, "error", e.getMessage()));
        }
    }
}

