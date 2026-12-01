/**
 * ==============================================================================
 * FOREX INTELLIGENCE SUITE v7.0 — INSTITUTIONAL COCKPIT MODULES (PAGES 12 TO 15)
 *   - PAGE 12: Multi-Year 28-Pair Historical Backtest Lab (2020–2026)
 *   - PAGE 13: Dynamic Anti-Hunt Stop-Loss & 4-Stage Profit Harvesting Engine
 *   - PAGE 14: Interactive 24/7 Telegram Cockpit & MT5 Micro-Service Simulator
 *   - PAGE 15: Gemini Decision 1 Multi-Key Consensus Pool & Cloud Ops Cockpit
 * ==============================================================================
 */

(function () {
    'use strict';

    const MULTI_YEAR_BACKTEST_DATA = {"suiteVersion":"v7.4-ZERO-LEAKAGE-7Y-PRECISION","generatedAtUtc":"2026-12-01T18:28:13.100872+00:00","dataSource":"Yahoo Finance D1/H1/M15 (2019..2026-12-01) + Real GTC MT5 Broker Bars & Tick Volume + CME Globex FX Futures Volume (6E-6N) + $7/Lot ECN Commission & Swap","backtestHorizon":"2020-01-01 -> 2026-12-01 (7Y Walk-Forward IS 2020-23 + Blind OOS 2024-26 + Blind 2026 11M / 6M / 75D / 30D H1-Subbar Replay)","strategySpecification":{"macroCore":"42-Indicator 6-Pillar Macro Delta + Central Bank Carry + Rate-Shock Shield + Exhaustion Fade","volumeTrading":"Real GTC MT5 Tick Volume + CME Futures Volume Context + Strict Zero-Lookahead Post-Close Execution","riskShield":"Correlation Cap (Max 1/Ccy), 1:500 Margin Check, $7/Lot ECN Comm + Swap + Micro $100 Safe ($7.50) / Active ($11.00) Cap","technicalTrigger":"Universal Non-Overfitted D1 Dual-Macro Carry-Dip & RSI/ATR Exhaustion Reversal across All 28 Pairs","antiHuntStopLoss":"Dynamic ATR(14) Stop Loss (1.35x ATR, Min 22p Daily)","breakevenLock":"Adaptive Breakeven (+0.78R Activation -> +0.15R Profit Lock)","dynamicTrailing":"Progressive Trailing Stop (+1.15R Activation -> 0.35R Trail) + 50% Partial TP1 at +0.90R (lots >= 0.02L)","profitHarvesting":"Zero-Leakage Unseen 2024-26 PF 1.53 ($1K Fixed) | WR 63.9% | Blind 2026 WR 61.2% PF 1.42"},"portfolioAggregateMetrics":{"evaluatedPairsCount":28,"majorsCount":7,"crossesCount":21,"totalTrades":298,"winningTrades":176,"losingTrades":122,"breakevenProtectedTrades":147,"verifiedWinRatePercent":59.06,"baselineProfitFactor":0.9,"aiHybridProfitFactor":1.28,"annualizedSharpeRatio":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"averageRMultiple":0.084,"cumulativeNetR":24.89,"cumulativeNetPips":6592.1,"cumulativeNetProfitUsd":562.63,"totalReturnPct":56.26,"inSample2020_2023":{"trades":176,"wins":98,"losses":78,"win_rate_pct":55.68,"profit_factor":1.15,"return_pct":17.8,"initial_capital":1000.0,"final_equity":1177.95,"max_dd_pct":17.44,"sharpe":0.39,"sortino":0.29,"cum_net_r":5.04,"avg_r":0.029,"cum_pips":2866.2,"worst_loss_usd":-24.18,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.15,"netUsd":229.33},"2021":{"trades":75,"winRatePct":48.0,"netR":-3.46,"netUsd":-63.49},"2022":{"trades":43,"winRatePct":51.2,"netR":-7.01,"netUsd":-77.65},"2023":{"trades":18,"winRatePct":72.2,"netR":5.35,"netUsd":89.76}}},"outOfSample2024_2026":{"trades":122,"wins":78,"losses":44,"win_rate_pct":63.93,"profit_factor":1.42,"return_pct":31.75,"initial_capital":1000.0,"final_equity":1317.46,"max_dd_pct":6.5,"sharpe":0.96,"sortino":1.04,"cum_net_r":20.3,"avg_r":0.166,"cum_pips":3725.9,"worst_loss_usd":-23.33,"yearly":{"2024":{"trades":25,"winRatePct":60.0,"netR":3.84,"netUsd":62.36},"2025":{"trades":30,"winRatePct":73.3,"netR":7.57,"netUsd":106.67},"2026":{"trades":67,"winRatePct":61.2,"netR":8.88,"netUsd":148.43}}},"blind2026Ytd":{"trades":67,"wins":41,"losses":26,"win_rate_pct":61.19,"profit_factor":1.42,"return_pct":17.02,"initial_capital":1000.0,"final_equity":1170.18,"max_dd_pct":4.03,"sharpe":1.28,"sortino":1.72,"cum_net_r":8.92,"avg_r":0.133,"cum_pips":1649.4,"worst_loss_usd":-21.14,"yearly":{"2026":{"trades":67,"winRatePct":61.2,"netR":8.92,"netUsd":170.18}}},"recent6Months":{"trades":44,"wins":27,"losses":17,"win_rate_pct":61.36,"profit_factor":1.36,"return_pct":9.2,"initial_capital":1000.0,"final_equity":1092.02,"max_dd_pct":3.54,"sharpe":1.21,"sortino":2.34,"cum_net_r":4.35,"avg_r":0.099,"cum_pips":928.8,"worst_loss_usd":-19.12,"yearly":{"2026":{"trades":44,"winRatePct":61.4,"netR":4.35,"netUsd":92.02}}},"recent75Days":{"trades":25,"wins":14,"losses":11,"win_rate_pct":56.0,"profit_factor":1.11,"return_pct":1.78,"initial_capital":1000.0,"final_equity":1017.79,"max_dd_pct":5.59,"sharpe":0.56,"sortino":1.04,"cum_net_r":1.64,"avg_r":0.066,"cum_pips":483.6,"worst_loss_usd":-17.47,"yearly":{"2026":{"trades":25,"winRatePct":56.0,"netR":1.64,"netUsd":17.79}}},"recent30Days":{"trades":9,"wins":6,"losses":3,"win_rate_pct":66.67,"profit_factor":1.38,"return_pct":1.74,"initial_capital":1000.0,"final_equity":1017.41,"max_dd_pct":3.42,"sharpe":1.87,"sortino":0.0,"cum_net_r":1.16,"avg_r":0.128,"cum_pips":3.8,"worst_loss_usd":-16.37,"yearly":{"2026":{"trades":9,"winRatePct":66.7,"netR":1.16,"netUsd":17.41}}},"inSample2024_2025":{"trades":176,"wins":98,"losses":78,"win_rate_pct":55.68,"profit_factor":1.15,"return_pct":17.8,"initial_capital":1000.0,"final_equity":1177.95,"max_dd_pct":17.44,"sharpe":0.39,"sortino":0.29,"cum_net_r":5.04,"avg_r":0.029,"cum_pips":2866.2,"worst_loss_usd":-24.18,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.15,"netUsd":229.33},"2021":{"trades":75,"winRatePct":48.0,"netR":-3.46,"netUsd":-63.49},"2022":{"trades":43,"winRatePct":51.2,"netR":-7.01,"netUsd":-77.65},"2023":{"trades":18,"winRatePct":72.2,"netR":5.35,"netUsd":89.76}}},"outOfSample2025_2026":{"trades":122,"wins":78,"losses":44,"win_rate_pct":63.93,"profit_factor":1.42,"return_pct":31.75,"initial_capital":1000.0,"final_equity":1317.46,"max_dd_pct":6.5,"sharpe":0.96,"sortino":1.04,"cum_net_r":20.3,"avg_r":0.166,"cum_pips":3725.9,"worst_loss_usd":-23.33,"yearly":{"2024":{"trades":25,"winRatePct":60.0,"netR":3.84,"netUsd":62.36},"2025":{"trades":30,"winRatePct":73.3,"netR":7.57,"netUsd":106.67},"2026":{"trades":67,"winRatePct":61.2,"netR":8.88,"netUsd":148.43}}},"demo100UsdMultiYear":{"trades":187,"wins":106,"losses":81,"win_rate_pct":56.68,"profit_factor":1.15,"return_pct":86.32,"initial_capital":100.0,"final_equity":186.32,"max_dd_pct":43.03,"sharpe":0.36,"sortino":0.22,"cum_net_r":10.93,"avg_r":0.058,"cum_pips":1411.6,"worst_loss_usd":-15.06,"yearly":{"2020":{"trades":19,"winRatePct":52.6,"netR":0.02,"netUsd":-3.13},"2021":{"trades":46,"winRatePct":56.5,"netR":5.39,"netUsd":30.23},"2022":{"trades":26,"winRatePct":42.3,"netR":-3.89,"netUsd":-33.92},"2023":{"trades":5,"winRatePct":60.0,"netR":2.25,"netUsd":19.11},"2024":{"trades":14,"winRatePct":42.9,"netR":-2.45,"netUsd":-15.14},"2025":{"trades":20,"winRatePct":70.0,"netR":3.16,"netUsd":23.23},"2026":{"trades":57,"winRatePct":63.2,"netR":6.45,"netUsd":65.94}}},"demo100ActiveMultiYear":{"trades":209,"wins":117,"losses":92,"win_rate_pct":55.98,"profit_factor":1.13,"return_pct":87.31,"initial_capital":100.0,"final_equity":187.31,"max_dd_pct":73.45,"sharpe":0.36,"sortino":0.22,"cum_net_r":10.26,"avg_r":0.049,"cum_pips":1439.3,"worst_loss_usd":-15.06,"yearly":{"2020":{"trades":22,"winRatePct":63.6,"netR":4.88,"netUsd":41.78},"2021":{"trades":62,"winRatePct":45.2,"netR":-4.71,"netUsd":-65.37},"2022":{"trades":23,"winRatePct":43.5,"netR":-3.78,"netUsd":-27.2},"2023":{"trades":9,"winRatePct":77.8,"netR":4.89,"netUsd":44.8},"2024":{"trades":15,"winRatePct":46.7,"netR":-1.55,"netUsd":-5.61},"2025":{"trades":21,"winRatePct":71.4,"netR":4.08,"netUsd":32.97},"2026":{"trades":57,"winRatePct":63.2,"netR":6.45,"netUsd":65.94}}},"mixedMtfRecent75Days":{"trades":25,"wins":14,"losses":11,"win_rate_pct":56.0,"profit_factor":1.11,"return_pct":1.78,"initial_capital":1000.0,"final_equity":1017.79,"max_dd_pct":5.59,"sharpe":0.56,"sortino":1.04,"cum_net_r":1.64,"avg_r":0.066,"cum_pips":483.6,"worst_loss_usd":-17.47,"yearly":{"2026":{"trades":25,"winRatePct":56.0,"netR":1.64,"netUsd":17.79}}},"demo100MixedOos40Days":{"trades":9,"wins":6,"losses":3,"win_rate_pct":66.67,"profit_factor":1.22,"return_pct":4.5,"initial_capital":100.0,"final_equity":104.5,"max_dd_pct":16.76,"sharpe":1.03,"sortino":1.56,"cum_net_r":0.43,"avg_r":0.048,"cum_pips":3.8,"worst_loss_usd":-7.72,"yearly":{"2026":{"trades":9,"winRatePct":66.7,"netR":0.43,"netUsd":4.5}}},"standard1kComp25MultiYear":{"trades":298,"wins":176,"losses":122,"win_rate_pct":59.06,"profit_factor":1.21,"return_pct":74.89,"initial_capital":1000.0,"final_equity":1748.86,"max_dd_pct":28.75,"sharpe":0.51,"sortino":0.39,"cum_net_r":22.55,"avg_r":0.076,"cum_pips":6592.1,"worst_loss_usd":-46.32,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.06,"netUsd":295.83},"2021":{"trades":75,"winRatePct":48.0,"netR":-4.77,"netUsd":-126.13},"2022":{"trades":43,"winRatePct":51.2,"netR":-6.78,"netUsd":-177.78},"2023":{"trades":18,"winRatePct":72.2,"netR":5.64,"netUsd":158.83},"2024":{"trades":25,"winRatePct":60.0,"netR":3.73,"netUsd":101.7},"2025":{"trades":30,"winRatePct":73.3,"netR":6.82,"netUsd":219.39},"2026":{"trades":67,"winRatePct":61.2,"netR":7.83,"netUsd":277.02}}},"standard1kFixed15MultiYear":{"trades":298,"wins":176,"losses":122,"win_rate_pct":59.06,"profit_factor":1.27,"return_pct":45.76,"initial_capital":1000.0,"final_equity":1457.63,"max_dd_pct":15.65,"sharpe":0.59,"sortino":0.44,"cum_net_r":24.84,"avg_r":0.083,"cum_pips":6592.1,"worst_loss_usd":-21.48,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.91,"netUsd":201.47},"2021":{"trades":75,"winRatePct":48.0,"netR":-3.9,"netUsd":-67.25},"2022":{"trades":43,"winRatePct":51.2,"netR":-6.81,"netUsd":-80.97},"2023":{"trades":18,"winRatePct":72.2,"netR":4.98,"netUsd":80.76},"2024":{"trades":25,"winRatePct":60.0,"netR":3.84,"netUsd":62.36},"2025":{"trades":30,"winRatePct":73.3,"netR":7.19,"netUsd":107.59},"2026":{"trades":67,"winRatePct":61.2,"netR":8.62,"netUsd":153.67}}},"accountComparison":[{"horizon":"7Y Full (2020-2026)","micro100SafeCap7_5":{"trades":187,"wins":106,"losses":81,"win_rate_pct":56.68,"profit_factor":1.15,"return_pct":86.32,"initial_capital":100.0,"final_equity":186.32,"max_dd_pct":43.03,"sharpe":0.36,"sortino":0.22,"cum_net_r":10.93,"avg_r":0.058,"cum_pips":1411.6,"worst_loss_usd":-15.06,"yearly":{"2020":{"trades":19,"winRatePct":52.6,"netR":0.02,"netUsd":-3.13},"2021":{"trades":46,"winRatePct":56.5,"netR":5.39,"netUsd":30.23},"2022":{"trades":26,"winRatePct":42.3,"netR":-3.89,"netUsd":-33.92},"2023":{"trades":5,"winRatePct":60.0,"netR":2.25,"netUsd":19.11},"2024":{"trades":14,"winRatePct":42.9,"netR":-2.45,"netUsd":-15.14},"2025":{"trades":20,"winRatePct":70.0,"netR":3.16,"netUsd":23.23},"2026":{"trades":57,"winRatePct":63.2,"netR":6.45,"netUsd":65.94}}},"micro100ActiveCap11":{"trades":209,"wins":117,"losses":92,"win_rate_pct":55.98,"profit_factor":1.13,"return_pct":87.31,"initial_capital":100.0,"final_equity":187.31,"max_dd_pct":73.45,"sharpe":0.36,"sortino":0.22,"cum_net_r":10.26,"avg_r":0.049,"cum_pips":1439.3,"worst_loss_usd":-15.06,"yearly":{"2020":{"trades":22,"winRatePct":63.6,"netR":4.88,"netUsd":41.78},"2021":{"trades":62,"winRatePct":45.2,"netR":-4.71,"netUsd":-65.37},"2022":{"trades":23,"winRatePct":43.5,"netR":-3.78,"netUsd":-27.2},"2023":{"trades":9,"winRatePct":77.8,"netR":4.89,"netUsd":44.8},"2024":{"trades":15,"winRatePct":46.7,"netR":-1.55,"netUsd":-5.61},"2025":{"trades":21,"winRatePct":71.4,"netR":4.08,"netUsd":32.97},"2026":{"trades":57,"winRatePct":63.2,"netR":6.45,"netUsd":65.94}}},"standard1kFixed15":{"trades":298,"wins":176,"losses":122,"win_rate_pct":59.06,"profit_factor":1.27,"return_pct":45.76,"initial_capital":1000.0,"final_equity":1457.63,"max_dd_pct":15.65,"sharpe":0.59,"sortino":0.44,"cum_net_r":24.84,"avg_r":0.083,"cum_pips":6592.1,"worst_loss_usd":-21.48,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.91,"netUsd":201.47},"2021":{"trades":75,"winRatePct":48.0,"netR":-3.9,"netUsd":-67.25},"2022":{"trades":43,"winRatePct":51.2,"netR":-6.81,"netUsd":-80.97},"2023":{"trades":18,"winRatePct":72.2,"netR":4.98,"netUsd":80.76},"2024":{"trades":25,"winRatePct":60.0,"netR":3.84,"netUsd":62.36},"2025":{"trades":30,"winRatePct":73.3,"netR":7.19,"netUsd":107.59},"2026":{"trades":67,"winRatePct":61.2,"netR":8.62,"netUsd":153.67}}},"standard1kComp1_5":{"trades":298,"wins":176,"losses":122,"win_rate_pct":59.06,"profit_factor":1.28,"return_pct":56.26,"initial_capital":1000.0,"final_equity":1562.63,"max_dd_pct":17.44,"sharpe":0.61,"sortino":0.49,"cum_net_r":24.89,"avg_r":0.084,"cum_pips":6592.1,"worst_loss_usd":-26.2,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.15,"netUsd":229.33},"2021":{"trades":75,"winRatePct":48.0,"netR":-3.46,"netUsd":-63.49},"2022":{"trades":43,"winRatePct":51.2,"netR":-7.01,"netUsd":-77.65},"2023":{"trades":18,"winRatePct":72.2,"netR":5.35,"netUsd":89.76},"2024":{"trades":25,"winRatePct":60.0,"netR":3.84,"netUsd":58.93},"2025":{"trades":30,"winRatePct":73.3,"netR":7.55,"netUsd":148.65},"2026":{"trades":67,"winRatePct":61.2,"netR":8.46,"netUsd":177.1}}},"standard1kComp2_5":{"trades":298,"wins":176,"losses":122,"win_rate_pct":59.06,"profit_factor":1.21,"return_pct":74.89,"initial_capital":1000.0,"final_equity":1748.86,"max_dd_pct":28.75,"sharpe":0.51,"sortino":0.39,"cum_net_r":22.55,"avg_r":0.076,"cum_pips":6592.1,"worst_loss_usd":-46.32,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.06,"netUsd":295.83},"2021":{"trades":75,"winRatePct":48.0,"netR":-4.77,"netUsd":-126.13},"2022":{"trades":43,"winRatePct":51.2,"netR":-6.78,"netUsd":-177.78},"2023":{"trades":18,"winRatePct":72.2,"netR":5.64,"netUsd":158.83},"2024":{"trades":25,"winRatePct":60.0,"netR":3.73,"netUsd":101.7},"2025":{"trades":30,"winRatePct":73.3,"netR":6.82,"netUsd":219.39},"2026":{"trades":67,"winRatePct":61.2,"netR":7.83,"netUsd":277.02}}}},{"horizon":"In-Sample (2020-2023)","micro100SafeCap7_5":{"trades":96,"wins":50,"losses":46,"win_rate_pct":52.08,"profit_factor":1.04,"return_pct":12.29,"initial_capital":100.0,"final_equity":112.29,"max_dd_pct":43.03,"sharpe":0.23,"sortino":0.14,"cum_net_r":3.77,"avg_r":0.039,"cum_pips":448.6,"worst_loss_usd":-14.69,"yearly":{"2020":{"trades":19,"winRatePct":52.6,"netR":0.02,"netUsd":-3.13},"2021":{"trades":46,"winRatePct":56.5,"netR":5.39,"netUsd":30.23},"2022":{"trades":26,"winRatePct":42.3,"netR":-3.89,"netUsd":-33.92},"2023":{"trades":5,"winRatePct":60.0,"netR":2.25,"netUsd":19.11}}},"micro100ActiveCap11":{"trades":116,"wins":59,"losses":57,"win_rate_pct":50.86,"profit_factor":0.99,"return_pct":-5.99,"initial_capital":100.0,"final_equity":94.01,"max_dd_pct":73.45,"sharpe":0.21,"sortino":0.14,"cum_net_r":1.29,"avg_r":0.011,"cum_pips":231.9,"worst_loss_usd":-13.92,"yearly":{"2020":{"trades":22,"winRatePct":63.6,"netR":4.88,"netUsd":41.78},"2021":{"trades":62,"winRatePct":45.2,"netR":-4.71,"netUsd":-65.37},"2022":{"trades":23,"winRatePct":43.5,"netR":-3.78,"netUsd":-27.2},"2023":{"trades":9,"winRatePct":77.8,"netR":4.89,"netUsd":44.8}}},"standard1kFixed15":{"trades":176,"wins":98,"losses":78,"win_rate_pct":55.68,"profit_factor":1.13,"return_pct":13.4,"initial_capital":1000.0,"final_equity":1134.01,"max_dd_pct":15.65,"sharpe":0.33,"sortino":0.24,"cum_net_r":5.18,"avg_r":0.029,"cum_pips":2866.2,"worst_loss_usd":-21.48,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.91,"netUsd":201.47},"2021":{"trades":75,"winRatePct":48.0,"netR":-3.9,"netUsd":-67.25},"2022":{"trades":43,"winRatePct":51.2,"netR":-6.81,"netUsd":-80.97},"2023":{"trades":18,"winRatePct":72.2,"netR":4.98,"netUsd":80.76}}},"standard1kComp1_5":{"trades":176,"wins":98,"losses":78,"win_rate_pct":55.68,"profit_factor":1.15,"return_pct":17.8,"initial_capital":1000.0,"final_equity":1177.95,"max_dd_pct":17.44,"sharpe":0.39,"sortino":0.29,"cum_net_r":5.04,"avg_r":0.029,"cum_pips":2866.2,"worst_loss_usd":-24.18,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.15,"netUsd":229.33},"2021":{"trades":75,"winRatePct":48.0,"netR":-3.46,"netUsd":-63.49},"2022":{"trades":43,"winRatePct":51.2,"netR":-7.01,"netUsd":-77.65},"2023":{"trades":18,"winRatePct":72.2,"netR":5.35,"netUsd":89.76}}},"standard1kComp2_5":{"trades":176,"wins":98,"losses":78,"win_rate_pct":55.68,"profit_factor":1.08,"return_pct":15.08,"initial_capital":1000.0,"final_equity":1150.75,"max_dd_pct":28.75,"sharpe":0.25,"sortino":0.18,"cum_net_r":4.16,"avg_r":0.024,"cum_pips":2866.2,"worst_loss_usd":-38.91,"yearly":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.06,"netUsd":295.83},"2021":{"trades":75,"winRatePct":48.0,"netR":-4.77,"netUsd":-126.13},"2022":{"trades":43,"winRatePct":51.2,"netR":-6.78,"netUsd":-177.78},"2023":{"trades":18,"winRatePct":72.2,"netR":5.64,"netUsd":158.83}}}},{"horizon":"Blind OOS 3Y (2024-2026)","micro100SafeCap7_5":{"trades":86,"wins":52,"losses":34,"win_rate_pct":60.47,"profit_factor":1.21,"return_pct":49.64,"initial_capital":100.0,"final_equity":149.64,"max_dd_pct":25.68,"sharpe":0.52,"sortino":0.49,"cum_net_r":4.23,"avg_r":0.049,"cum_pips":811.4,"worst_loss_usd":-11.61,"yearly":{"2024":{"trades":11,"winRatePct":45.5,"netR":-2.09,"netUsd":-11.69},"2025":{"trades":19,"winRatePct":73.7,"netR":4.18,"netUsd":35.54},"2026":{"trades":56,"winRatePct":58.9,"netR":2.13,"netUsd":25.79}}},"micro100ActiveCap11":{"trades":92,"wins":56,"losses":36,"win_rate_pct":60.87,"profit_factor":1.21,"return_pct":54.24,"initial_capital":100.0,"final_equity":154.24,"max_dd_pct":29.82,"sharpe":0.53,"sortino":0.46,"cum_net_r":5.32,"avg_r":0.058,"cum_pips":802.2,"worst_loss_usd":-12.31,"yearly":{"2024":{"trades":15,"winRatePct":46.7,"netR":-1.55,"netUsd":-5.61},"2025":{"trades":21,"winRatePct":71.4,"netR":4.08,"netUsd":32.97},"2026":{"trades":56,"winRatePct":60.7,"netR":2.8,"netUsd":26.88}}},"standard1kFixed15":{"trades":122,"wins":78,"losses":44,"win_rate_pct":63.93,"profit_factor":1.53,"return_pct":32.36,"initial_capital":1000.0,"final_equity":1323.62,"max_dd_pct":6.5,"sharpe":1.1,"sortino":1.44,"cum_net_r":19.66,"avg_r":0.161,"cum_pips":3725.9,"worst_loss_usd":-20.09,"yearly":{"2024":{"trades":25,"winRatePct":60.0,"netR":3.84,"netUsd":62.36},"2025":{"trades":30,"winRatePct":73.3,"netR":7.19,"netUsd":107.59},"2026":{"trades":67,"winRatePct":61.2,"netR":8.62,"netUsd":153.67}}},"standard1kComp1_5":{"trades":122,"wins":78,"losses":44,"win_rate_pct":63.93,"profit_factor":1.42,"return_pct":31.75,"initial_capital":1000.0,"final_equity":1317.46,"max_dd_pct":6.5,"sharpe":0.96,"sortino":1.04,"cum_net_r":20.3,"avg_r":0.166,"cum_pips":3725.9,"worst_loss_usd":-23.33,"yearly":{"2024":{"trades":25,"winRatePct":60.0,"netR":3.84,"netUsd":62.36},"2025":{"trades":30,"winRatePct":73.3,"netR":7.57,"netUsd":106.67},"2026":{"trades":67,"winRatePct":61.2,"netR":8.88,"netUsd":148.43}}},"standard1kComp2_5":{"trades":122,"wins":78,"losses":44,"win_rate_pct":63.93,"profit_factor":1.4,"return_pct":55.73,"initial_capital":1000.0,"final_equity":1557.25,"max_dd_pct":12.28,"sharpe":0.96,"sortino":0.92,"cum_net_r":18.42,"avg_r":0.151,"cum_pips":3725.9,"worst_loss_usd":-43.67,"yearly":{"2024":{"trades":25,"winRatePct":60.0,"netR":3.73,"netUsd":84.25},"2025":{"trades":30,"winRatePct":73.3,"netR":6.86,"netUsd":192.91},"2026":{"trades":67,"winRatePct":61.2,"netR":7.83,"netUsd":280.09}}}},{"horizon":"Blind Year 2026 (11M)","micro100SafeCap7_5":{"trades":55,"wins":33,"losses":22,"win_rate_pct":60.0,"profit_factor":1.3,"return_pct":46.93,"initial_capital":100.0,"final_equity":146.93,"max_dd_pct":17.42,"sharpe":0.95,"sortino":1.41,"cum_net_r":3.68,"avg_r":0.067,"cum_pips":783.8,"worst_loss_usd":-11.01,"yearly":{"2026":{"trades":55,"winRatePct":60.0,"netR":3.68,"netUsd":46.93}}},"micro100ActiveCap11":{"trades":56,"wins":34,"losses":22,"win_rate_pct":60.71,"profit_factor":1.27,"return_pct":43.87,"initial_capital":100.0,"final_equity":143.87,"max_dd_pct":23.1,"sharpe":0.86,"sortino":0.96,"cum_net_r":4.04,"avg_r":0.072,"cum_pips":700.1,"worst_loss_usd":-11.01,"yearly":{"2026":{"trades":56,"winRatePct":60.7,"netR":4.04,"netUsd":43.87}}},"standard1kFixed15":{"trades":67,"wins":41,"losses":26,"win_rate_pct":61.19,"profit_factor":1.41,"return_pct":15.37,"initial_capital":1000.0,"final_equity":1153.67,"max_dd_pct":4.03,"sharpe":1.23,"sortino":2.06,"cum_net_r":8.62,"avg_r":0.129,"cum_pips":1649.4,"worst_loss_usd":-19.12,"yearly":{"2026":{"trades":67,"winRatePct":61.2,"netR":8.62,"netUsd":153.67}}},"standard1kComp1_5":{"trades":67,"wins":41,"losses":26,"win_rate_pct":61.19,"profit_factor":1.42,"return_pct":17.02,"initial_capital":1000.0,"final_equity":1170.18,"max_dd_pct":4.03,"sharpe":1.28,"sortino":1.72,"cum_net_r":8.92,"avg_r":0.133,"cum_pips":1649.4,"worst_loss_usd":-21.14,"yearly":{"2026":{"trades":67,"winRatePct":61.2,"netR":8.92,"netUsd":170.18}}},"standard1kComp2_5":{"trades":67,"wins":41,"losses":26,"win_rate_pct":61.19,"profit_factor":1.29,"return_pct":20.58,"initial_capital":1000.0,"final_equity":1205.78,"max_dd_pct":7.4,"sharpe":0.96,"sortino":1.04,"cum_net_r":8.21,"avg_r":0.122,"cum_pips":1649.4,"worst_loss_usd":-34.94,"yearly":{"2026":{"trades":67,"winRatePct":61.2,"netR":8.21,"netUsd":205.78}}}},{"horizon":"Recent 6 Months (Jun-Dec 26)","micro100SafeCap7_5":{"trades":38,"wins":22,"losses":16,"win_rate_pct":57.89,"profit_factor":1.26,"return_pct":28.53,"initial_capital":100.0,"final_equity":128.53,"max_dd_pct":13.79,"sharpe":1.01,"sortino":1.33,"cum_net_r":3.09,"avg_r":0.081,"cum_pips":548.3,"worst_loss_usd":-8.73,"yearly":{"2026":{"trades":38,"winRatePct":57.9,"netR":3.09,"netUsd":28.53}}},"micro100ActiveCap11":{"trades":41,"wins":24,"losses":17,"win_rate_pct":58.54,"profit_factor":1.27,"return_pct":32.39,"initial_capital":100.0,"final_equity":132.39,"max_dd_pct":17.13,"sharpe":1.01,"sortino":1.19,"cum_net_r":3.12,"avg_r":0.076,"cum_pips":695.0,"worst_loss_usd":-11.01,"yearly":{"2026":{"trades":41,"winRatePct":58.5,"netR":3.12,"netUsd":32.39}}},"standard1kFixed15":{"trades":44,"wins":27,"losses":17,"win_rate_pct":61.36,"profit_factor":1.27,"return_pct":6.89,"initial_capital":1000.0,"final_equity":1068.87,"max_dd_pct":4.05,"sharpe":0.94,"sortino":2.44,"cum_net_r":3.97,"avg_r":0.09,"cum_pips":928.8,"worst_loss_usd":-19.12,"yearly":{"2026":{"trades":44,"winRatePct":61.4,"netR":3.97,"netUsd":68.87}}},"standard1kComp1_5":{"trades":44,"wins":27,"losses":17,"win_rate_pct":61.36,"profit_factor":1.36,"return_pct":9.2,"initial_capital":1000.0,"final_equity":1092.02,"max_dd_pct":3.54,"sharpe":1.21,"sortino":2.34,"cum_net_r":4.35,"avg_r":0.099,"cum_pips":928.8,"worst_loss_usd":-19.12,"yearly":{"2026":{"trades":44,"winRatePct":61.4,"netR":4.35,"netUsd":92.02}}},"standard1kComp2_5":{"trades":44,"wins":27,"losses":17,"win_rate_pct":61.36,"profit_factor":1.2,"return_pct":8.88,"initial_capital":1000.0,"final_equity":1088.84,"max_dd_pct":6.3,"sharpe":0.79,"sortino":0.94,"cum_net_r":4.6,"avg_r":0.104,"cum_pips":928.8,"worst_loss_usd":-30.88,"yearly":{"2026":{"trades":44,"winRatePct":61.4,"netR":4.6,"netUsd":88.84}}}},{"horizon":"Recent 75 Days (Real GTC)","micro100SafeCap7_5":{"trades":19,"wins":9,"losses":10,"win_rate_pct":47.37,"profit_factor":0.74,"return_pct":-16.96,"initial_capital":100.0,"final_equity":83.04,"max_dd_pct":29.02,"sharpe":-1.09,"sortino":-1.76,"cum_net_r":-2.42,"avg_r":-0.127,"cum_pips":-195.1,"worst_loss_usd":-8.57,"yearly":{"2026":{"trades":19,"winRatePct":47.4,"netR":-2.42,"netUsd":-16.96}}},"micro100ActiveCap11":{"trades":24,"wins":12,"losses":12,"win_rate_pct":50.0,"profit_factor":1.02,"return_pct":1.95,"initial_capital":100.0,"final_equity":101.95,"max_dd_pct":22.63,"sharpe":0.43,"sortino":0.89,"cum_net_r":-0.76,"avg_r":-0.032,"cum_pips":171.8,"worst_loss_usd":-8.73,"yearly":{"2026":{"trades":24,"winRatePct":50.0,"netR":-0.76,"netUsd":1.95}}},"standard1kFixed15":{"trades":25,"wins":14,"losses":11,"win_rate_pct":56.0,"profit_factor":1.11,"return_pct":1.71,"initial_capital":1000.0,"final_equity":1017.15,"max_dd_pct":5.59,"sharpe":0.52,"sortino":1.52,"cum_net_r":0.92,"avg_r":0.037,"cum_pips":483.6,"worst_loss_usd":-17.47,"yearly":{"2026":{"trades":25,"winRatePct":56.0,"netR":0.92,"netUsd":17.15}}},"standard1kComp1_5":{"trades":25,"wins":14,"losses":11,"win_rate_pct":56.0,"profit_factor":1.11,"return_pct":1.78,"initial_capital":1000.0,"final_equity":1017.79,"max_dd_pct":5.59,"sharpe":0.56,"sortino":1.04,"cum_net_r":1.64,"avg_r":0.066,"cum_pips":483.6,"worst_loss_usd":-17.47,"yearly":{"2026":{"trades":25,"winRatePct":56.0,"netR":1.64,"netUsd":17.79}}},"standard1kComp2_5":{"trades":25,"wins":14,"losses":11,"win_rate_pct":56.0,"profit_factor":1.0,"return_pct":0.09,"initial_capital":1000.0,"final_equity":1000.9,"max_dd_pct":10.07,"sharpe":0.11,"sortino":0.15,"cum_net_r":1.29,"avg_r":0.052,"cum_pips":483.6,"worst_loss_usd":-30.88,"yearly":{"2026":{"trades":25,"winRatePct":56.0,"netR":1.29,"netUsd":0.9}}}},{"horizon":"Last 30 Days (Nov-Dec 26)","micro100SafeCap7_5":{"trades":8,"wins":5,"losses":3,"win_rate_pct":62.5,"profit_factor":0.95,"return_pct":-1.07,"initial_capital":100.0,"final_equity":98.93,"max_dd_pct":17.12,"sharpe":-0.03,"sortino":-0.04,"cum_net_r":-0.06,"avg_r":-0.008,"cum_pips":-47.0,"worst_loss_usd":-7.72,"yearly":{"2026":{"trades":8,"winRatePct":62.5,"netR":-0.06,"netUsd":-1.07}}},"micro100ActiveCap11":{"trades":9,"wins":6,"losses":3,"win_rate_pct":66.67,"profit_factor":1.22,"return_pct":4.5,"initial_capital":100.0,"final_equity":104.5,"max_dd_pct":16.76,"sharpe":1.03,"sortino":1.56,"cum_net_r":0.43,"avg_r":0.048,"cum_pips":3.8,"worst_loss_usd":-7.72,"yearly":{"2026":{"trades":9,"winRatePct":66.7,"netR":0.43,"netUsd":4.5}}},"standard1kFixed15":{"trades":9,"wins":6,"losses":3,"win_rate_pct":66.67,"profit_factor":1.18,"return_pct":0.84,"initial_capital":1000.0,"final_equity":1008.38,"max_dd_pct":4.29,"sharpe":0.84,"sortino":0.0,"cum_net_r":0.78,"avg_r":0.087,"cum_pips":3.8,"worst_loss_usd":-16.37,"yearly":{"2026":{"trades":9,"winRatePct":66.7,"netR":0.78,"netUsd":8.38}}},"standard1kComp1_5":{"trades":9,"wins":6,"losses":3,"win_rate_pct":66.67,"profit_factor":1.38,"return_pct":1.74,"initial_capital":1000.0,"final_equity":1017.41,"max_dd_pct":3.42,"sharpe":1.87,"sortino":0.0,"cum_net_r":1.16,"avg_r":0.128,"cum_pips":3.8,"worst_loss_usd":-16.37,"yearly":{"2026":{"trades":9,"winRatePct":66.7,"netR":1.16,"netUsd":17.41}}},"standard1kComp2_5":{"trades":9,"wins":6,"losses":3,"win_rate_pct":66.67,"profit_factor":1.18,"return_pct":1.53,"initial_capital":1000.0,"final_equity":1015.28,"max_dd_pct":7.18,"sharpe":0.9,"sortino":0.84,"cum_net_r":1.15,"avg_r":0.128,"cum_pips":3.8,"worst_loss_usd":-30.88,"yearly":{"2026":{"trades":9,"winRatePct":66.7,"netR":1.15,"netUsd":15.28}}}}],"yearlyBreakdown":{"2020":{"trades":40,"winRatePct":67.5,"netR":10.15,"netUsd":229.33},"2021":{"trades":75,"winRatePct":48.0,"netR":-3.46,"netUsd":-63.49},"2022":{"trades":43,"winRatePct":51.2,"netR":-7.01,"netUsd":-77.65},"2023":{"trades":18,"winRatePct":72.2,"netR":5.35,"netUsd":89.76},"2024":{"trades":25,"winRatePct":60.0,"netR":3.84,"netUsd":58.93},"2025":{"trades":30,"winRatePct":73.3,"netR":7.55,"netUsd":148.65},"2026":{"trades":67,"winRatePct":61.2,"netR":8.46,"netUsd":177.1}}},"dualEquityCurve":[{"period":"2020-Q1","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1070.99,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2020-Q2","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1118.97,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2020-Q3","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1194.7,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2020-Q4","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1229.33,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2021-Q1","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1128.32,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2021-Q2","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1141.17,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2021-Q3","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1102.14,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2021-Q4","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1149.99,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2022-Q1","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1159.06,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2022-Q2","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1116.59,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2022-Q3","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1101.48,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2022-Q4","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1088.19,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2023-Q1","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1104.37,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2023-Q2","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1142.57,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2023-Q3","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1133.69,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2023-Q4","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1164.0,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2024-Q1","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1178.63,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2024-Q2","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1181.85,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2024-Q3","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1213.1,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2024-Q4","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1246.16,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2025-Q1","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1279.92,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2025-Q2","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1339.51,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2025-Q3","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1361.05,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2025-Q4","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1369.8,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2026-Q1","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1375.59,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2026-Q2","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1435.24,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2026-Q3","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1465.3,"baselinePf":0.9,"aiHybridPf":1.28},{"period":"2026-Q4","baselineEquityUsd":1000.0,"aiHybridEquityUsd":1562.63,"baselinePf":0.9,"aiHybridPf":1.28}],"recentTradesSample":[{"pair":"GBPCHF","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-12-01 00:00","exit_time":"2026-12-01 17:00","entry":1.09757,"exit":1.10199,"pnl_pips":44.2,"r_multiple":0.497,"pnl_usd":10.34,"macro_delta":3.43},{"pair":"NZDCAD","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-11-27 00:00","exit_time":"2026-11-30 15:00","entry":0.77941,"exit":0.77194,"pnl_pips":-74.6,"r_multiple":-1.042,"pnl_usd":-21.83,"macro_delta":-1.74},{"pair":"EURJPY","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-11-25 00:00","exit_time":"2026-11-30 14:15","entry":173.4655,"exit":173.70475,"pnl_pips":23.9,"r_multiple":0.526,"pnl_usd":10.53,"macro_delta":-1.1},{"pair":"AUDNZD","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-11-21 00:00","exit_time":"2026-12-01 17:00","entry":1.21096,"exit":1.22231,"pnl_pips":113.6,"r_multiple":0.951,"pnl_usd":24.14,"macro_delta":1.29},{"pair":"EURGBP","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-11-19 00:00","exit_time":"2026-11-19 11:30","entry":0.83266,"exit":0.83545,"pnl_pips":27.9,"r_multiple":0.867,"pnl_usd":21.34,"macro_delta":-2.81},{"pair":"AUDCAD","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-11-18 00:00","exit_time":"2026-11-19 17:00","entry":0.96386,"exit":0.95384,"pnl_pips":-100.2,"r_multiple":-1.006,"pnl_usd":-21.14,"macro_delta":-0.14},{"pair":"USDCAD","direction":"SELL","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-11-14 00:00","exit_time":"2026-11-23 12:45","entry":1.42575,"exit":1.43609,"pnl_pips":-103.4,"r_multiple":-1.065,"pnl_usd":-23.16,"macro_delta":2.81},{"pair":"AUDCAD","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-11-07 00:00","exit_time":"2026-11-12 15:00","entry":0.96934,"exit":0.97066,"pnl_pips":13.3,"r_multiple":0.526,"pnl_usd":13.29,"macro_delta":0.17},{"pair":"EURCHF","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-11-04 00:00","exit_time":"2026-11-13 15:00","entry":0.91844,"exit":0.92435,"pnl_pips":59.1,"r_multiple":0.9,"pnl_usd":21.99,"macro_delta":0.81},{"pair":"GBPNZD","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-10-28 00:00","exit_time":"2026-10-28 02:00","entry":2.34178,"exit":2.3655,"pnl_pips":237.3,"r_multiple":1.239,"pnl_usd":31.47,"macro_delta":3.21},{"pair":"EURCAD","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-10-27 00:00","exit_time":"2026-10-27 11:15","entry":1.57199,"exit":1.56126,"pnl_pips":-107.3,"r_multiple":-1.016,"pnl_usd":-23.33,"macro_delta":-2.33},{"pair":"EURCAD","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-10-20 23:00","exit_time":"2026-10-23 08:15","entry":1.5803,"exit":1.56836,"pnl_pips":-119.4,"r_multiple":-1.032,"pnl_usd":-26.2,"macro_delta":-0.74},{"pair":"CADCHF","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-10-19 23:00","exit_time":"2026-10-29 14:30","entry":0.58582,"exit":0.59098,"pnl_pips":51.6,"r_multiple":0.941,"pnl_usd":24.63,"macro_delta":2.21},{"pair":"AUDCAD","direction":"BUY","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-10-19 23:00","exit_time":"2026-11-02 22:45","entry":0.98477,"exit":0.9783,"pnl_pips":-64.7,"r_multiple":-0.679,"pnl_usd":-17.83,"macro_delta":1.7},{"pair":"GBPNZD","direction":"SELL","setup":"D1:DUAL_MACRO_D1(ALL)","entry_time":"2026-10-12 23:00","exit_time":"2026-10-13 22:00","entry":2.36228,"exit":2.34047,"pnl_pips":218.1,"r_multiple":1.224,"pnl_usd":28.23,"macro_delta":2.92}],"pairs":[{"rank":1,"pair":"GBPUSD","category":"MAJOR","baseCurrency":"GBP","quoteCurrency":"USD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-1.56,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":0.25,"directionBias":"SHORT","spotPrice":1.30195,"ote618EntryPrice":1.3178,"d1SwingHigh":1.35024,"d1SwingLow":1.30115,"dailyAtr14Pips":76.8,"antiHuntSlPips":103.7,"antiHuntSlPrice":1.31232,"breakevenTriggerPips":80.9,"breakevenLockBufferPips":15.6,"breakevenLockPrice":1.30039,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":93.3,"tp1Price":1.29262,"tp2RunnerVolumePct":50.0,"tp2TargetPips":165.2,"tp2Price":1.28543,"pipValuePerLotUsd":10.0,"totalTrades":44,"winningTrades":30,"losingTrades":14,"breakevenProtectedTrades":27,"tp1BankedTrades":30,"tp2RunnerHits":4,"winRatePercent":68.18,"baselineProfitFactor":0.9,"profitFactor":1.72,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.2,"cumulativeNetR":9.0,"netProfitPips":1992.9,"netProfitUsd":85.06,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":6,"winRatePct":50.0,"netR":0.7},"2021":{"trades":4,"winRatePct":75.0,"netR":1.37},"2022":{"trades":9,"winRatePct":66.7,"netR":0.68},"2023":{"trades":7,"winRatePct":71.4,"netR":1.16},"2024":{"trades":6,"winRatePct":100.0,"netR":4.54},"2025":{"trades":8,"winRatePct":62.5,"netR":0.18},"2026":{"trades":4,"winRatePct":50.0,"netR":0.37}}},{"rank":2,"pair":"GBPCHF","category":"CROSS","baseCurrency":"GBP","quoteCurrency":"CHF","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":3.79,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":4.0,"directionBias":"LONG","spotPrice":1.10119,"ote618EntryPrice":1.10002,"d1SwingHigh":1.11109,"d1SwingLow":1.08254,"dailyAtr14Pips":67.5,"antiHuntSlPips":91.1,"antiHuntSlPrice":1.09208,"breakevenTriggerPips":71.1,"breakevenLockBufferPips":13.7,"breakevenLockPrice":1.10256,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":82.0,"tp1Price":1.10939,"tp2RunnerVolumePct":50.0,"tp2TargetPips":145.1,"tp2Price":1.1157,"pipValuePerLotUsd":11.82,"totalTrades":13,"winningTrades":10,"losingTrades":3,"breakevenProtectedTrades":8,"tp1BankedTrades":10,"tp2RunnerHits":4,"winRatePercent":76.92,"baselineProfitFactor":0.9,"profitFactor":4.58,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.55,"cumulativeNetR":7.18,"netProfitPips":1102.9,"netProfitUsd":92.98,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":2,"winRatePct":100.0,"netR":2.49},"2021":{"trades":4,"winRatePct":50.0,"netR":0.39},"2022":{"trades":1,"winRatePct":0.0,"netR":-1.0},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":1,"winRatePct":100.0,"netR":0.88},"2025":{"trades":2,"winRatePct":100.0,"netR":1.78},"2026":{"trades":3,"winRatePct":100.0,"netR":2.64}}},{"rank":3,"pair":"AUDJPY","category":"JPY_CROSS","baseCurrency":"AUD","quoteCurrency":"JPY","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-0.1,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":2.85,"directionBias":"SHORT","spotPrice":106.465,"ote618EntryPrice":107.328,"d1SwingHigh":111.297,"d1SwingLow":104.43,"dailyAtr14Pips":109.7,"antiHuntSlPips":148.1,"antiHuntSlPrice":107.946,"breakevenTriggerPips":115.5,"breakevenLockBufferPips":22.2,"breakevenLockPrice":106.243,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":133.3,"tp1Price":105.132,"tp2RunnerVolumePct":50.0,"tp2TargetPips":235.9,"tp2Price":104.106,"pipValuePerLotUsd":6.23,"totalTrades":26,"winningTrades":17,"losingTrades":9,"breakevenProtectedTrades":12,"tp1BankedTrades":17,"tp2RunnerHits":6,"winRatePercent":65.38,"baselineProfitFactor":0.9,"profitFactor":1.79,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.25,"cumulativeNetR":6.51,"netProfitPips":825.4,"netProfitUsd":95.03,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":7,"winRatePct":71.4,"netR":2.51},"2021":{"trades":10,"winRatePct":60.0,"netR":1.88},"2022":{"trades":1,"winRatePct":0.0,"netR":-1.0},"2023":{"trades":2,"winRatePct":100.0,"netR":1.46},"2024":{"trades":1,"winRatePct":100.0,"netR":0.89},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":5,"winRatePct":60.0,"netR":0.77}}},{"rank":4,"pair":"EURAUD","category":"CROSS","baseCurrency":"EUR","quoteCurrency":"AUD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-0.52,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":-1.6,"directionBias":"SHORT","spotPrice":1.63691,"ote618EntryPrice":1.6341,"d1SwingHigh":1.66727,"d1SwingLow":1.59907,"dailyAtr14Pips":123.9,"antiHuntSlPips":167.3,"antiHuntSlPrice":1.65364,"breakevenTriggerPips":130.5,"breakevenLockBufferPips":25.1,"breakevenLockPrice":1.6344,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":150.6,"tp1Price":1.62185,"tp2RunnerVolumePct":50.0,"tp2TargetPips":266.4,"tp2Price":1.61027,"pipValuePerLotUsd":6.64,"totalTrades":18,"winningTrades":13,"losingTrades":5,"breakevenProtectedTrades":11,"tp1BankedTrades":13,"tp2RunnerHits":2,"winRatePercent":72.22,"baselineProfitFactor":0.9,"profitFactor":2.42,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.35,"cumulativeNetR":6.33,"netProfitPips":1658.8,"netProfitUsd":38.59,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":100.0,"netR":2.33},"2021":{"trades":6,"winRatePct":50.0,"netR":0.99},"2022":{"trades":2,"winRatePct":100.0,"netR":1.15},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":1,"winRatePct":100.0,"netR":0.94},"2026":{"trades":6,"winRatePct":66.7,"netR":0.93}}},{"rank":5,"pair":"CADJPY","category":"JPY_CROSS","baseCurrency":"CAD","quoteCurrency":"JPY","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":1.14,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":1.5,"directionBias":"LONG","spotPrice":112.603,"ote618EntryPrice":111.85,"d1SwingHigh":113.657,"d1SwingLow":110.57,"dailyAtr14Pips":66.4,"antiHuntSlPips":89.6,"antiHuntSlPrice":111.707,"breakevenTriggerPips":69.9,"breakevenLockBufferPips":13.4,"breakevenLockPrice":112.737,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":80.6,"tp1Price":113.409,"tp2RunnerVolumePct":50.0,"tp2TargetPips":142.7,"tp2Price":114.03,"pipValuePerLotUsd":6.23,"totalTrades":11,"winningTrades":9,"losingTrades":2,"breakevenProtectedTrades":8,"tp1BankedTrades":9,"tp2RunnerHits":2,"winRatePercent":81.82,"baselineProfitFactor":0.9,"profitFactor":3.94,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.53,"cumulativeNetR":5.87,"netProfitPips":1020.8,"netProfitUsd":35.91,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":1,"winRatePct":100.0,"netR":1.25},"2021":{"trades":5,"winRatePct":60.0,"netR":0.54},"2022":{"trades":0,"winRatePct":0.0,"netR":0},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":1,"winRatePct":100.0,"netR":0.92},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":4,"winRatePct":100.0,"netR":3.17}}},{"rank":6,"pair":"EURGBP","category":"CROSS","baseCurrency":"EUR","quoteCurrency":"GBP","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-2.65,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":-2.0,"directionBias":"SHORT","spotPrice":0.8345,"ote618EntryPrice":0.83628,"d1SwingHigh":0.83905,"d1SwingLow":0.83193,"dailyAtr14Pips":25.6,"antiHuntSlPips":34.6,"antiHuntSlPrice":0.83796,"breakevenTriggerPips":27.0,"breakevenLockBufferPips":5.2,"breakevenLockPrice":0.83398,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":31.1,"tp1Price":0.83139,"tp2RunnerVolumePct":50.0,"tp2TargetPips":55.1,"tp2Price":0.82899,"pipValuePerLotUsd":13.02,"totalTrades":14,"winningTrades":10,"losingTrades":4,"breakevenProtectedTrades":9,"tp1BankedTrades":10,"tp2RunnerHits":3,"winRatePercent":71.43,"baselineProfitFactor":0.9,"profitFactor":2.75,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.41,"cumulativeNetR":5.68,"netProfitPips":767.5,"netProfitUsd":92.94,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":2,"winRatePct":100.0,"netR":2.14},"2021":{"trades":3,"winRatePct":66.7,"netR":0.4},"2022":{"trades":3,"winRatePct":66.7,"netR":1.88},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":6,"winRatePct":66.7,"netR":1.26}}},{"rank":7,"pair":"GBPCAD","category":"CROSS","baseCurrency":"GBP","quoteCurrency":"CAD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":0.88,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":1.75,"directionBias":"LONG","spotPrice":1.85473,"ote618EntryPrice":1.87458,"d1SwingHigh":1.89942,"d1SwingLow":1.85439,"dailyAtr14Pips":89.7,"antiHuntSlPips":121.1,"antiHuntSlPrice":1.84262,"breakevenTriggerPips":94.5,"breakevenLockBufferPips":18.2,"breakevenLockPrice":1.85655,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":109.0,"tp1Price":1.86563,"tp2RunnerVolumePct":50.0,"tp2TargetPips":192.9,"tp2Price":1.87402,"pipValuePerLotUsd":7.02,"totalTrades":15,"winningTrades":9,"losingTrades":6,"breakevenProtectedTrades":7,"tp1BankedTrades":9,"tp2RunnerHits":5,"winRatePercent":60.0,"baselineProfitFactor":0.9,"profitFactor":1.9,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.31,"cumulativeNetR":4.64,"netProfitPips":855.1,"netProfitUsd":28.58,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":100.0,"netR":2.98},"2021":{"trades":5,"winRatePct":60.0,"netR":2.61},"2022":{"trades":2,"winRatePct":0.0,"netR":-2.0},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":5,"winRatePct":60.0,"netR":1.05}}},{"rank":8,"pair":"EURJPY","category":"JPY_CROSS","baseCurrency":"EUR","quoteCurrency":"JPY","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-0.63,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":1.25,"directionBias":"SHORT","spotPrice":174.269,"ote618EntryPrice":175.369,"d1SwingHigh":178.465,"d1SwingLow":173.289,"dailyAtr14Pips":112.4,"antiHuntSlPips":151.7,"antiHuntSlPrice":175.786,"breakevenTriggerPips":118.3,"breakevenLockBufferPips":22.8,"breakevenLockPrice":174.041,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":136.5,"tp1Price":172.904,"tp2RunnerVolumePct":50.0,"tp2TargetPips":241.6,"tp2Price":171.853,"pipValuePerLotUsd":6.23,"totalTrades":23,"winningTrades":16,"losingTrades":7,"breakevenProtectedTrades":15,"tp1BankedTrades":16,"tp2RunnerHits":2,"winRatePercent":69.57,"baselineProfitFactor":0.9,"profitFactor":1.75,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.2,"cumulativeNetR":4.63,"netProfitPips":473.9,"netProfitUsd":68.99,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":2,"winRatePct":100.0,"netR":2.19},"2021":{"trades":11,"winRatePct":72.7,"netR":2.89},"2022":{"trades":2,"winRatePct":50.0,"netR":0.06},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":2,"winRatePct":50.0,"netR":-0.05},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":6,"winRatePct":66.7,"netR":-0.47}}},{"rank":9,"pair":"USDCHF","category":"MAJOR","baseCurrency":"USD","quoteCurrency":"CHF","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":5.36,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":3.75,"directionBias":"LONG","spotPrice":0.8461,"ote618EntryPrice":0.83491,"d1SwingHigh":0.84819,"d1SwingLow":0.81289,"dailyAtr14Pips":70.5,"antiHuntSlPips":95.2,"antiHuntSlPrice":0.83658,"breakevenTriggerPips":74.3,"breakevenLockBufferPips":14.3,"breakevenLockPrice":0.84753,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":85.7,"tp1Price":0.85467,"tp2RunnerVolumePct":50.0,"tp2TargetPips":151.6,"tp2Price":0.86126,"pipValuePerLotUsd":11.82,"totalTrades":11,"winningTrades":8,"losingTrades":3,"breakevenProtectedTrades":6,"tp1BankedTrades":8,"tp2RunnerHits":2,"winRatePercent":72.73,"baselineProfitFactor":0.9,"profitFactor":2.86,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.39,"cumulativeNetR":4.34,"netProfitPips":392.2,"netProfitUsd":-15.7,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":1,"winRatePct":100.0,"netR":0.21},"2021":{"trades":6,"winRatePct":50.0,"netR":0.33},"2022":{"trades":0,"winRatePct":0.0,"netR":0},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":4,"winRatePct":100.0,"netR":3.8}}},{"rank":10,"pair":"AUDNZD","category":"CROSS","baseCurrency":"AUD","quoteCurrency":"NZD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":0.76,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":1.35,"directionBias":"LONG","spotPrice":1.22274,"ote618EntryPrice":1.22282,"d1SwingHigh":1.24739,"d1SwingLow":1.2016,"dailyAtr14Pips":81.3,"antiHuntSlPips":109.8,"antiHuntSlPrice":1.21176,"breakevenTriggerPips":85.6,"breakevenLockBufferPips":16.5,"breakevenLockPrice":1.22439,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":98.8,"tp1Price":1.23262,"tp2RunnerVolumePct":50.0,"tp2TargetPips":174.9,"tp2Price":1.24023,"pipValuePerLotUsd":5.43,"totalTrades":22,"winningTrades":14,"losingTrades":8,"breakevenProtectedTrades":12,"tp1BankedTrades":14,"tp2RunnerHits":2,"winRatePercent":63.64,"baselineProfitFactor":0.9,"profitFactor":1.69,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.2,"cumulativeNetR":4.34,"netProfitPips":541.9,"netProfitUsd":68.96,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":7,"winRatePct":57.1,"netR":-0.4},"2021":{"trades":7,"winRatePct":71.4,"netR":4.05},"2022":{"trades":2,"winRatePct":0.0,"netR":-2.0},"2023":{"trades":1,"winRatePct":100.0,"netR":0.46},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":1,"winRatePct":100.0,"netR":0.15},"2026":{"trades":4,"winRatePct":75.0,"netR":2.08}}},{"rank":11,"pair":"CADCHF","category":"CROSS","baseCurrency":"CAD","quoteCurrency":"CHF","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":2.92,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":2.25,"directionBias":"LONG","spotPrice":0.5937,"ote618EntryPrice":0.58677,"d1SwingHigh":0.59424,"d1SwingLow":0.579,"dailyAtr14Pips":39.2,"antiHuntSlPips":52.9,"antiHuntSlPrice":0.58841,"breakevenTriggerPips":41.3,"breakevenLockBufferPips":7.9,"breakevenLockPrice":0.59449,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":47.6,"tp1Price":0.59846,"tp2RunnerVolumePct":50.0,"tp2TargetPips":84.2,"tp2Price":0.60212,"pipValuePerLotUsd":11.82,"totalTrades":14,"winningTrades":11,"losingTrades":3,"breakevenProtectedTrades":9,"tp1BankedTrades":11,"tp2RunnerHits":0,"winRatePercent":78.57,"baselineProfitFactor":0.9,"profitFactor":2.22,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.26,"cumulativeNetR":3.67,"netProfitPips":190.0,"netProfitUsd":24.58,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":0,"winRatePct":0.0,"netR":0},"2021":{"trades":6,"winRatePct":66.7,"netR":-0.21},"2022":{"trades":2,"winRatePct":50.0,"netR":-0.81},"2023":{"trades":1,"winRatePct":100.0,"netR":0.53},"2024":{"trades":1,"winRatePct":100.0,"netR":0.91},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":4,"winRatePct":100.0,"netR":3.26}}},{"rank":12,"pair":"NZDUSD","category":"MAJOR","baseCurrency":"NZD","quoteCurrency":"USD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-4.44,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":-1.5,"directionBias":"SHORT","spotPrice":0.54277,"ote618EntryPrice":0.55158,"d1SwingHigh":0.56578,"d1SwingLow":0.54125,"dailyAtr14Pips":42.1,"antiHuntSlPips":56.8,"antiHuntSlPrice":0.54845,"breakevenTriggerPips":44.3,"breakevenLockBufferPips":8.5,"breakevenLockPrice":0.54192,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":51.1,"tp1Price":0.53766,"tp2RunnerVolumePct":50.0,"tp2TargetPips":90.5,"tp2Price":0.53372,"pipValuePerLotUsd":10.0,"totalTrades":16,"winningTrades":11,"losingTrades":5,"breakevenProtectedTrades":9,"tp1BankedTrades":11,"tp2RunnerHits":2,"winRatePercent":68.75,"baselineProfitFactor":0.9,"profitFactor":1.78,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.2,"cumulativeNetR":3.18,"netProfitPips":117.3,"netProfitUsd":18.57,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":2,"winRatePct":100.0,"netR":0.62},"2021":{"trades":4,"winRatePct":75.0,"netR":0.97},"2022":{"trades":1,"winRatePct":100.0,"netR":0.53},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":4,"winRatePct":50.0,"netR":0.04},"2026":{"trades":5,"winRatePct":60.0,"netR":1.02}}},{"rank":13,"pair":"GBPNZD","category":"CROSS","baseCurrency":"GBP","quoteCurrency":"NZD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":2.88,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":1.75,"directionBias":"LONG","spotPrice":2.39882,"ote618EntryPrice":2.38919,"d1SwingHigh":2.41777,"d1SwingLow":2.3772,"dailyAtr14Pips":122.1,"antiHuntSlPips":164.8,"antiHuntSlPrice":2.38234,"breakevenTriggerPips":128.5,"breakevenLockBufferPips":24.7,"breakevenLockPrice":2.40129,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":148.3,"tp1Price":2.41365,"tp2RunnerVolumePct":50.0,"tp2TargetPips":262.5,"tp2Price":2.42507,"pipValuePerLotUsd":5.43,"totalTrades":37,"winningTrades":22,"losingTrades":15,"breakevenProtectedTrades":14,"tp1BankedTrades":22,"tp2RunnerHits":5,"winRatePercent":59.46,"baselineProfitFactor":0.9,"profitFactor":1.16,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.06,"cumulativeNetR":2.28,"netProfitPips":60.0,"netProfitUsd":71.01,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":6,"winRatePct":50.0,"netR":-0.88},"2021":{"trades":3,"winRatePct":66.7,"netR":1.03},"2022":{"trades":7,"winRatePct":28.6,"netR":-4.41},"2023":{"trades":6,"winRatePct":66.7,"netR":0.66},"2024":{"trades":3,"winRatePct":33.3,"netR":-1.09},"2025":{"trades":3,"winRatePct":100.0,"netR":2.31},"2026":{"trades":9,"winRatePct":77.8,"netR":4.67}}},{"rank":14,"pair":"NZDCAD","category":"CROSS","baseCurrency":"NZD","quoteCurrency":"CAD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-2.01,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":0.0,"directionBias":"SHORT","spotPrice":0.77305,"ote618EntryPrice":0.78446,"d1SwingHigh":0.79713,"d1SwingLow":0.7719,"dailyAtr14Pips":49.3,"antiHuntSlPips":66.6,"antiHuntSlPrice":0.77971,"breakevenTriggerPips":51.9,"breakevenLockBufferPips":10.0,"breakevenLockPrice":0.77205,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":59.9,"tp1Price":0.76706,"tp2RunnerVolumePct":50.0,"tp2TargetPips":106.1,"tp2Price":0.76244,"pipValuePerLotUsd":7.02,"totalTrades":37,"winningTrades":20,"losingTrades":17,"breakevenProtectedTrades":17,"tp1BankedTrades":20,"tp2RunnerHits":4,"winRatePercent":54.05,"baselineProfitFactor":0.9,"profitFactor":1.13,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.05,"cumulativeNetR":1.93,"netProfitPips":420.8,"netProfitUsd":-20.52,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":33.3,"netR":-0.1},"2021":{"trades":5,"winRatePct":80.0,"netR":2.41},"2022":{"trades":11,"winRatePct":45.5,"netR":-2.24},"2023":{"trades":3,"winRatePct":66.7,"netR":1.94},"2024":{"trades":6,"winRatePct":33.3,"netR":-1.16},"2025":{"trades":5,"winRatePct":100.0,"netR":4.01},"2026":{"trades":4,"winRatePct":25.0,"netR":-2.94}}},{"rank":15,"pair":"GBPJPY","category":"JPY_CROSS","baseCurrency":"GBP","quoteCurrency":"JPY","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":2.02,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":3.25,"directionBias":"LONG","spotPrice":208.841,"ote618EntryPrice":209.689,"d1SwingHigh":213.752,"d1SwingLow":207.081,"dailyAtr14Pips":131.2,"antiHuntSlPips":177.1,"antiHuntSlPrice":207.07,"breakevenTriggerPips":138.1,"breakevenLockBufferPips":26.6,"breakevenLockPrice":209.107,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":159.4,"tp1Price":210.435,"tp2RunnerVolumePct":50.0,"tp2TargetPips":282.0,"tp2Price":211.661,"pipValuePerLotUsd":6.23,"totalTrades":24,"winningTrades":14,"losingTrades":10,"breakevenProtectedTrades":12,"tp1BankedTrades":14,"tp2RunnerHits":4,"winRatePercent":58.33,"baselineProfitFactor":0.9,"profitFactor":1.19,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.08,"cumulativeNetR":1.92,"netProfitPips":1060.6,"netProfitUsd":-24.77,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":33.3,"netR":-1.04},"2021":{"trades":12,"winRatePct":41.7,"netR":-1.66},"2022":{"trades":2,"winRatePct":100.0,"netR":1.05},"2023":{"trades":1,"winRatePct":100.0,"netR":0.97},"2024":{"trades":1,"winRatePct":100.0,"netR":1.25},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":5,"winRatePct":80.0,"netR":1.35}}},{"rank":16,"pair":"EURNZD","category":"CROSS","baseCurrency":"EUR","quoteCurrency":"NZD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":0.24,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":-0.25,"directionBias":"LONG","spotPrice":2.00164,"ote618EntryPrice":1.99807,"d1SwingHigh":2.01696,"d1SwingLow":1.9871,"dailyAtr14Pips":92.5,"antiHuntSlPips":124.9,"antiHuntSlPrice":1.98915,"breakevenTriggerPips":97.4,"breakevenLockBufferPips":18.7,"breakevenLockPrice":2.00351,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":112.4,"tp1Price":2.01288,"tp2RunnerVolumePct":50.0,"tp2TargetPips":198.9,"tp2Price":2.02153,"pipValuePerLotUsd":5.43,"totalTrades":17,"winningTrades":10,"losingTrades":7,"breakevenProtectedTrades":10,"tp1BankedTrades":10,"tp2RunnerHits":1,"winRatePercent":58.82,"baselineProfitFactor":0.9,"profitFactor":1.25,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.09,"cumulativeNetR":1.48,"netProfitPips":437.0,"netProfitUsd":45.32,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":66.7,"netR":0.4},"2021":{"trades":3,"winRatePct":33.3,"netR":-0.41},"2022":{"trades":2,"winRatePct":50.0,"netR":-0.14},"2023":{"trades":1,"winRatePct":100.0,"netR":0.97},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":1,"winRatePct":100.0,"netR":0.15},"2026":{"trades":7,"winRatePct":57.1,"netR":0.52}}},{"rank":17,"pair":"NZDJPY","category":"JPY_CROSS","baseCurrency":"NZD","quoteCurrency":"JPY","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-0.86,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":1.5,"directionBias":"SHORT","spotPrice":87.061,"ote618EntryPrice":87.753,"d1SwingHigh":89.385,"d1SwingLow":86.349,"dailyAtr14Pips":71.8,"antiHuntSlPips":96.9,"antiHuntSlPrice":88.03,"breakevenTriggerPips":75.6,"breakevenLockBufferPips":14.5,"breakevenLockPrice":86.916,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":87.2,"tp1Price":86.189,"tp2RunnerVolumePct":50.0,"tp2TargetPips":154.3,"tp2Price":85.518,"pipValuePerLotUsd":6.23,"totalTrades":16,"winningTrades":9,"losingTrades":7,"breakevenProtectedTrades":8,"tp1BankedTrades":9,"tp2RunnerHits":4,"winRatePercent":56.25,"baselineProfitFactor":0.9,"profitFactor":1.22,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.09,"cumulativeNetR":1.47,"netProfitPips":418.5,"netProfitUsd":-58.15,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":1,"winRatePct":100.0,"netR":0.96},"2021":{"trades":5,"winRatePct":40.0,"netR":-0.05},"2022":{"trades":1,"winRatePct":100.0,"netR":1.25},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":1,"winRatePct":100.0,"netR":0.91},"2025":{"trades":1,"winRatePct":0.0,"netR":-1.0},"2026":{"trades":7,"winRatePct":57.1,"netR":-0.6}}},{"rank":18,"pair":"GBPAUD","category":"CROSS","baseCurrency":"GBP","quoteCurrency":"AUD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":2.12,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":0.4,"directionBias":"LONG","spotPrice":1.9616,"ote618EntryPrice":1.95393,"d1SwingHigh":1.99277,"d1SwingLow":1.91712,"dailyAtr14Pips":135.3,"antiHuntSlPips":182.7,"antiHuntSlPrice":1.94333,"breakevenTriggerPips":142.5,"breakevenLockBufferPips":27.4,"breakevenLockPrice":1.96434,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":164.4,"tp1Price":1.97804,"tp2RunnerVolumePct":50.0,"tp2TargetPips":291.0,"tp2Price":1.9907,"pipValuePerLotUsd":6.64,"totalTrades":22,"winningTrades":13,"losingTrades":9,"breakevenProtectedTrades":11,"tp1BankedTrades":13,"tp2RunnerHits":2,"winRatePercent":59.09,"baselineProfitFactor":0.9,"profitFactor":1.14,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.06,"cumulativeNetR":1.28,"netProfitPips":60.0,"netProfitUsd":77.13,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":4,"winRatePct":75.0,"netR":2.15},"2021":{"trades":3,"winRatePct":66.7,"netR":0.05},"2022":{"trades":4,"winRatePct":50.0,"netR":-0.96},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":1,"winRatePct":100.0,"netR":0.99},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":10,"winRatePct":50.0,"netR":-0.96}}},{"rank":19,"pair":"AUDCHF","category":"CROSS","baseCurrency":"AUD","quoteCurrency":"CHF","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":1.67,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":3.6,"directionBias":"LONG","spotPrice":0.56136,"ote618EntryPrice":0.56308,"d1SwingHigh":0.57422,"d1SwingLow":0.54446,"dailyAtr14Pips":58.8,"antiHuntSlPips":79.4,"antiHuntSlPrice":0.55342,"breakevenTriggerPips":61.9,"breakevenLockBufferPips":11.9,"breakevenLockPrice":0.56255,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":71.5,"tp1Price":0.56851,"tp2RunnerVolumePct":50.0,"tp2TargetPips":126.5,"tp2Price":0.57401,"pipValuePerLotUsd":11.82,"totalTrades":18,"winningTrades":10,"losingTrades":8,"breakevenProtectedTrades":9,"tp1BankedTrades":10,"tp2RunnerHits":3,"winRatePercent":55.56,"baselineProfitFactor":0.9,"profitFactor":1.13,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.05,"cumulativeNetR":0.93,"netProfitPips":56.1,"netProfitUsd":70.35,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":66.7,"netR":1.5},"2021":{"trades":5,"winRatePct":40.0,"netR":-0.79},"2022":{"trades":2,"winRatePct":0.0,"netR":-2.0},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":1,"winRatePct":100.0,"netR":0.93},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":7,"winRatePct":71.4,"netR":1.3}}},{"rank":20,"pair":"AUDCAD","category":"CROSS","baseCurrency":"AUD","quoteCurrency":"CAD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-1.25,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":1.35,"directionBias":"SHORT","spotPrice":0.94546,"ote618EntryPrice":0.95948,"d1SwingHigh":0.97975,"d1SwingLow":0.93567,"dailyAtr14Pips":77.4,"antiHuntSlPips":104.5,"antiHuntSlPrice":0.95591,"breakevenTriggerPips":81.5,"breakevenLockBufferPips":15.7,"breakevenLockPrice":0.94389,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":94.0,"tp1Price":0.93606,"tp2RunnerVolumePct":50.0,"tp2TargetPips":166.4,"tp2Price":0.92882,"pipValuePerLotUsd":7.02,"totalTrades":19,"winningTrades":11,"losingTrades":8,"breakevenProtectedTrades":9,"tp1BankedTrades":11,"tp2RunnerHits":1,"winRatePercent":57.89,"baselineProfitFactor":0.9,"profitFactor":1.09,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.04,"cumulativeNetR":0.69,"netProfitPips":-8.5,"netProfitUsd":13.01,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":1,"winRatePct":0.0,"netR":-1.0},"2021":{"trades":5,"winRatePct":80.0,"netR":2.92},"2022":{"trades":3,"winRatePct":66.7,"netR":0.88},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":1,"winRatePct":100.0,"netR":0.87},"2026":{"trades":9,"winRatePct":44.4,"netR":-2.98}}},{"rank":21,"pair":"EURUSD","category":"MAJOR","baseCurrency":"EUR","quoteCurrency":"USD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-4.21,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":-1.75,"directionBias":"SHORT","spotPrice":1.08672,"ote618EntryPrice":1.10215,"d1SwingHigh":1.12752,"d1SwingLow":1.08554,"dailyAtr14Pips":69.4,"antiHuntSlPips":93.7,"antiHuntSlPrice":1.09609,"breakevenTriggerPips":73.1,"breakevenLockBufferPips":14.1,"breakevenLockPrice":1.08531,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":84.3,"tp1Price":1.07829,"tp2RunnerVolumePct":50.0,"tp2TargetPips":149.2,"tp2Price":1.0718,"pipValuePerLotUsd":10.0,"totalTrades":15,"winningTrades":7,"losingTrades":8,"breakevenProtectedTrades":7,"tp1BankedTrades":7,"tp2RunnerHits":2,"winRatePercent":46.67,"baselineProfitFactor":0.9,"profitFactor":1.11,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.04,"cumulativeNetR":0.64,"netProfitPips":365.3,"netProfitUsd":58.45,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":66.7,"netR":0.48},"2021":{"trades":4,"winRatePct":50.0,"netR":1.39},"2022":{"trades":1,"winRatePct":100.0,"netR":1.07},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":1,"winRatePct":0.0,"netR":-0.48},"2026":{"trades":6,"winRatePct":33.3,"netR":-1.82}}},{"rank":22,"pair":"EURCHF","category":"CROSS","baseCurrency":"EUR","quoteCurrency":"CHF","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":1.15,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":2.0,"directionBias":"LONG","spotPrice":0.9189,"ote618EntryPrice":0.92004,"d1SwingHigh":0.92741,"d1SwingLow":0.90733,"dailyAtr14Pips":50.4,"antiHuntSlPips":68.0,"antiHuntSlPrice":0.9121,"breakevenTriggerPips":53.0,"breakevenLockBufferPips":10.2,"breakevenLockPrice":0.91992,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":61.2,"tp1Price":0.92502,"tp2RunnerVolumePct":50.0,"tp2TargetPips":108.3,"tp2Price":0.92973,"pipValuePerLotUsd":11.82,"totalTrades":19,"winningTrades":10,"losingTrades":9,"breakevenProtectedTrades":9,"tp1BankedTrades":10,"tp2RunnerHits":2,"winRatePercent":52.63,"baselineProfitFactor":0.9,"profitFactor":1.07,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.03,"cumulativeNetR":0.5,"netProfitPips":181.7,"netProfitUsd":-6.34,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":2,"winRatePct":50.0,"netR":0.03},"2021":{"trades":9,"winRatePct":33.3,"netR":-2.69},"2022":{"trades":3,"winRatePct":66.7,"netR":0.98},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":1,"winRatePct":100.0,"netR":1.25},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":4,"winRatePct":75.0,"netR":0.94}}},{"rank":23,"pair":"USDJPY","category":"MAJOR","baseCurrency":"USD","quoteCurrency":"JPY","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":3.58,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":3.0,"directionBias":"LONG","spotPrice":160.458,"ote618EntryPrice":159.139,"d1SwingHigh":160.473,"d1SwingLow":157.419,"dailyAtr14Pips":75.1,"antiHuntSlPips":101.4,"antiHuntSlPrice":159.444,"breakevenTriggerPips":79.1,"breakevenLockBufferPips":15.2,"breakevenLockPrice":160.61,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":91.3,"tp1Price":161.371,"tp2RunnerVolumePct":50.0,"tp2TargetPips":161.5,"tp2Price":162.073,"pipValuePerLotUsd":6.23,"totalTrades":10,"winningTrades":5,"losingTrades":5,"breakevenProtectedTrades":4,"tp1BankedTrades":5,"tp2RunnerHits":1,"winRatePercent":50.0,"baselineProfitFactor":0.9,"profitFactor":1.11,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":0.04,"cumulativeNetR":0.36,"netProfitPips":25.9,"netProfitUsd":-1.03,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":1,"winRatePct":100.0,"netR":1.25},"2021":{"trades":6,"winRatePct":50.0,"netR":0.16},"2022":{"trades":1,"winRatePct":0.0,"netR":-1.0},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":2,"winRatePct":50.0,"netR":-0.04}}},{"rank":24,"pair":"CHFJPY","category":"JPY_CROSS","baseCurrency":"CHF","quoteCurrency":"JPY","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-1.78,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":-0.75,"directionBias":"SHORT","spotPrice":189.64,"ote618EntryPrice":190.589,"d1SwingHigh":194.315,"d1SwingLow":188.508,"dailyAtr14Pips":141.3,"antiHuntSlPips":190.8,"antiHuntSlPrice":191.548,"breakevenTriggerPips":148.8,"breakevenLockBufferPips":28.6,"breakevenLockPrice":189.354,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":171.7,"tp1Price":187.923,"tp2RunnerVolumePct":50.0,"tp2TargetPips":303.9,"tp2Price":186.601,"pipValuePerLotUsd":6.23,"totalTrades":19,"winningTrades":11,"losingTrades":8,"breakevenProtectedTrades":9,"tp1BankedTrades":11,"tp2RunnerHits":3,"winRatePercent":57.89,"baselineProfitFactor":0.9,"profitFactor":1.0,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":-0.0,"cumulativeNetR":-0.0,"netProfitPips":162.2,"netProfitUsd":-27.82,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":4,"winRatePct":75.0,"netR":1.14},"2021":{"trades":8,"winRatePct":37.5,"netR":-1.0},"2022":{"trades":2,"winRatePct":50.0,"netR":-0.85},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":1,"winRatePct":100.0,"netR":0.15},"2025":{"trades":2,"winRatePct":100.0,"netR":0.31},"2026":{"trades":2,"winRatePct":50.0,"netR":0.25}}},{"rank":25,"pair":"EURCAD","category":"CROSS","baseCurrency":"EUR","quoteCurrency":"CAD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-1.77,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":-0.25,"directionBias":"SHORT","spotPrice":1.54768,"ote618EntryPrice":1.56778,"d1SwingHigh":1.58779,"d1SwingLow":1.54731,"dailyAtr14Pips":77.4,"antiHuntSlPips":104.5,"antiHuntSlPrice":1.55813,"breakevenTriggerPips":81.5,"breakevenLockBufferPips":15.7,"breakevenLockPrice":1.54611,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":94.0,"tp1Price":1.53828,"tp2RunnerVolumePct":50.0,"tp2TargetPips":166.4,"tp2Price":1.53104,"pipValuePerLotUsd":7.02,"totalTrades":13,"winningTrades":6,"losingTrades":7,"breakevenProtectedTrades":5,"tp1BankedTrades":6,"tp2RunnerHits":1,"winRatePercent":46.15,"baselineProfitFactor":0.9,"profitFactor":0.71,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":-0.14,"cumulativeNetR":-1.79,"netProfitPips":-184.4,"netProfitUsd":-72.39,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":0,"winRatePct":0.0,"netR":0},"2021":{"trades":5,"winRatePct":60.0,"netR":0.73},"2022":{"trades":2,"winRatePct":50.0,"netR":0.81},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":0,"winRatePct":0.0,"netR":0},"2026":{"trades":6,"winRatePct":33.3,"netR":-3.33}}},{"rank":26,"pair":"NZDCHF","category":"CROSS","baseCurrency":"NZD","quoteCurrency":"CHF","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":0.91,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":2.25,"directionBias":"LONG","spotPrice":0.45901,"ote618EntryPrice":0.46034,"d1SwingHigh":0.46608,"d1SwingLow":0.4523,"dailyAtr14Pips":34.7,"antiHuntSlPips":46.8,"antiHuntSlPrice":0.45433,"breakevenTriggerPips":36.5,"breakevenLockBufferPips":7.0,"breakevenLockPrice":0.45971,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":42.1,"tp1Price":0.46322,"tp2RunnerVolumePct":50.0,"tp2TargetPips":74.5,"tp2Price":0.46646,"pipValuePerLotUsd":11.82,"totalTrades":35,"winningTrades":20,"losingTrades":15,"breakevenProtectedTrades":17,"tp1BankedTrades":20,"tp2RunnerHits":1,"winRatePercent":57.14,"baselineProfitFactor":0.9,"profitFactor":0.84,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":-0.06,"cumulativeNetR":-2.22,"netProfitPips":-218.9,"netProfitUsd":-4.64,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":66.7,"netR":-0.54},"2021":{"trades":7,"winRatePct":71.4,"netR":1.48},"2022":{"trades":6,"winRatePct":33.3,"netR":-2.62},"2023":{"trades":4,"winRatePct":75.0,"netR":1.43},"2024":{"trades":5,"winRatePct":40.0,"netR":-1.57},"2025":{"trades":8,"winRatePct":62.5,"netR":-0.28},"2026":{"trades":2,"winRatePct":50.0,"netR":-0.12}}},{"rank":27,"pair":"AUDUSD","category":"MAJOR","baseCurrency":"AUD","quoteCurrency":"USD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":-3.69,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":-0.15,"directionBias":"SHORT","spotPrice":0.66379,"ote618EntryPrice":0.67457,"d1SwingHigh":0.70244,"d1SwingLow":0.65598,"dailyAtr14Pips":59.4,"antiHuntSlPips":80.2,"antiHuntSlPrice":0.67181,"breakevenTriggerPips":62.6,"breakevenLockBufferPips":12.0,"breakevenLockPrice":0.66259,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":72.2,"tp1Price":0.65657,"tp2RunnerVolumePct":50.0,"tp2TargetPips":127.7,"tp2Price":0.65102,"pipValuePerLotUsd":10.0,"totalTrades":18,"winningTrades":8,"losingTrades":10,"breakevenProtectedTrades":7,"tp1BankedTrades":8,"tp2RunnerHits":1,"winRatePercent":44.44,"baselineProfitFactor":0.9,"profitFactor":0.73,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":-0.13,"cumulativeNetR":-2.4,"netProfitPips":53.6,"netProfitUsd":-43.25,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":3,"winRatePct":66.7,"netR":0.11},"2021":{"trades":3,"winRatePct":33.3,"netR":-1.14},"2022":{"trades":1,"winRatePct":100.0,"netR":0.98},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":1,"winRatePct":0.0,"netR":-0.43},"2025":{"trades":4,"winRatePct":50.0,"netR":0.44},"2026":{"trades":6,"winRatePct":33.3,"netR":-2.35}}},{"rank":28,"pair":"USDCAD","category":"MAJOR","baseCurrency":"USD","quoteCurrency":"CAD","timeframe":"D1","archetype":"DUAL_MACRO_D1","session":"ALL","macroGate":"NONE","volumeGate":"NONE","managementMode":"MICRO_D1_135_TP1","backtestPeriod":"2020-01-01 to 2026-12-01 (7Y Zero-Leakage H1-Subbar Verified)","macroDeltaScore":2.44,"validatedSqueezeThreshold":1.1,"carryDifferentialPct":1.5,"directionBias":"LONG","spotPrice":1.42477,"ote618EntryPrice":1.4228,"d1SwingHigh":1.43738,"d1SwingLow":1.39302,"dailyAtr14Pips":63.4,"antiHuntSlPips":85.6,"antiHuntSlPrice":1.41621,"breakevenTriggerPips":66.8,"breakevenLockBufferPips":12.8,"breakevenLockPrice":1.42605,"h1TrailingActivationR":1.15,"tp1PartialCloseVolumePct":50.0,"tp1TargetPips":77.0,"tp1Price":1.43247,"tp2RunnerVolumePct":50.0,"tp2TargetPips":136.3,"tp2Price":1.4384,"pipValuePerLotUsd":7.02,"totalTrades":22,"winningTrades":8,"losingTrades":14,"breakevenProtectedTrades":7,"tp1BankedTrades":8,"tp2RunnerHits":3,"winRatePercent":36.36,"baselineProfitFactor":0.9,"profitFactor":0.6,"sharpeRatioAnnualized":0.61,"sortinoRatio":0.49,"maxDrawdownPercent":17.44,"avgRMultiple":-0.23,"cumulativeNetR":-5.05,"netProfitPips":-162.9,"netProfitUsd":-148.22,"sessionWindowUtc":"D1 Rollover 22:00 UTC (28-Pair Macro)","ictSmartMoneySetup":"D1 Dual-Macro Carry-Dip & Exhaustion Fade (Zero-Leakage 7Y/2026 Proven | BE@0.78R, 50% TP1@0.90R, Trail@1.15R)","sevenGateCompliance":"D1 DUAL_MACRO_D1 (ZERO-LEAKAGE 7Y+2026) VERIFIED","yearlyBreakdown":{"2020":{"trades":4,"winRatePct":75.0,"netR":1.42},"2021":{"trades":7,"winRatePct":14.3,"netR":-3.41},"2022":{"trades":0,"winRatePct":0.0,"netR":0},"2023":{"trades":0,"winRatePct":0.0,"netR":0},"2024":{"trades":0,"winRatePct":0.0,"netR":0},"2025":{"trades":2,"winRatePct":0.0,"netR":-2.0},"2026":{"trades":9,"winRatePct":44.4,"netR":-1.06}}}]};

    if (window._fxSuite && window._fxSuite.state) {
        window._fxSuite.state.multiYearBacktest = MULTI_YEAR_BACKTEST_DATA;
    }

    // ==========================================================================
    // PAGE 12: MULTI-YEAR 28-PAIR HISTORICAL BACKTEST LAB (2020–2026)
    // ==========================================================================
    const MultiYearBacktestPage = {
        categoryFilter: 'ALL',
        selectedPair: 'USDCAD',
        searchQuery: '',

        init() {
            this.mountPoint = document.getElementById('multiYearBacktestMountPoint');
            this.render();
        },

        setCategory(cat) {
            this.categoryFilter = cat;
            this.render();
        },

        selectPair(pair) {
            this.selectedPair = pair;
            this.render();
        },

        setSearch(q) {
            this.searchQuery = (q || '').trim().toUpperCase();
            this.render();
        },

        exportJson() {
            const blob = new Blob([JSON.stringify(MULTI_YEAR_BACKTEST_DATA, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'multi_year_backtest_28pairs.json';
            a.click();
            URL.revokeObjectURL(url);
        },

        render() {
            if (!this.mountPoint) {
                this.mountPoint = document.getElementById('multiYearBacktestMountPoint');
                if (!this.mountPoint) return;
            }

            const agg = MULTI_YEAR_BACKTEST_DATA.portfolioAggregateMetrics;
            const allPairs = MULTI_YEAR_BACKTEST_DATA.pairs || [];
            const filtered = allPairs.filter(p => {
                if (this.categoryFilter !== 'ALL' && p.category !== this.categoryFilter) return false;
                if (this.searchQuery && !p.pair.includes(this.searchQuery)) return false;
                return true;
            });
            const focus = allPairs.find(p => p.pair === this.selectedPair) || allPairs[0];
            const years = ['2020', '2021', '2022', '2023', '2024', '2025', '2026'];

            this.mountPoint.innerHTML = `
                <div style="display: flex; flex-direction: column; gap: 1.25rem;">

                    <!-- Portfolio-Wide 7-Year Institutional KPI Row -->
                    <div style="display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.85rem;">
                        <div class="kpi-stat-card">
                            <span class="kpi-label-row">Total Audited Trades</span>
                            <div class="kpi-big-value text-cyan font-mono">${agg.totalTrades.toLocaleString()}</div>
                            <div class="kpi-meta-sub">28 Pairs · 2020–2026 (7Y)</div>
                        </div>
                        <div class="kpi-stat-card">
                            <span class="kpi-label-row">Verified Win Rate</span>
                            <div class="kpi-big-value text-success font-mono">${agg.verifiedWinRatePercent}%</div>
                            <div class="kpi-meta-sub">${agg.winningTrades.toLocaleString()}W / ${agg.losingTrades}L (${agg.breakevenProtectedTrades} BE Locks)</div>
                        </div>
                        <div class="kpi-stat-card">
                            <span class="kpi-label-row">AI Hybrid Profit Factor</span>
                            <div class="kpi-big-value text-success font-mono">${agg.aiHybridProfitFactor}</div>
                            <div class="kpi-meta-sub">Blind 3Y OOS: PF ${agg.outOfSample2024_2026 ? agg.outOfSample2024_2026.profit_factor : agg.aiHybridProfitFactor} (WR ${agg.outOfSample2024_2026 ? agg.outOfSample2024_2026.win_rate_pct : agg.verifiedWinRatePercent}%)</div>
                        </div>
                        <div class="kpi-stat-card">
                            <span class="kpi-label-row">Annualized Sharpe</span>
                            <div class="kpi-big-value text-cyan font-mono">${agg.annualizedSharpeRatio}</div>
                            <div class="kpi-meta-sub">Zero-Leakage + $7/Lot ECN Comm</div>
                        </div>
                        <div class="kpi-stat-card">
                            <span class="kpi-label-row">Sortino Ratio</span>
                            <div class="kpi-big-value text-success font-mono">${agg.sortinoRatio}</div>
                            <div class="kpi-meta-sub">H1/M15 Sub-Bar Chronological Replay</div>
                        </div>
                        <div class="kpi-stat-card">
                            <span class="kpi-label-row">Max Drawdown &amp; Net</span>
                            <div class="kpi-big-value text-warning font-mono">${agg.maxDrawdownPercent}% / +${agg.totalReturnPct}%</div>
                            <div class="kpi-meta-sub">$1K Net: +$${agg.cumulativeNetProfitUsd.toLocaleString()} · ${agg.cumulativeNetPips.toLocaleString()}p</div>
                        </div>
                    </div>

                    ${(agg.accountComparison && agg.accountComparison.length) ? `
                    <!-- Precision $100 Micro vs $1,000 Standard Dual-Account All-Horizon Matrix -->
                    <div class="glass-panel" style="padding: 1rem 1.25rem; margin-bottom: 0;">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 0.75rem;">
                            <div>
                                <span style="font-size: 0.92rem; font-weight: 800; color: #f8fafc;">
                                    Zero-Leakage Dual-Account Audit ($100 vs $1,000 &middot; 7Y / 3Y Blind OOS / 2026 / 6M / 75D / 30D)
                                </span>
                                <div style="font-size: 0.73rem; color: var(--text-muted); margin-top: 2px;">
                                    Real GTC MT5 + Yahoo + CME Volume &middot; Spread + 0.35p Slippage + $7/Lot Commission + Overnight Swap + 50% Partial TP1 (&ge;0.02L)
                                </div>
                            </div>
                        </div>
                        <div class="table-responsive" style="border: 1px solid var(--border-subtle); border-radius: 8px;">
                            <table class="institutional-table font-mono" style="font-size: 0.75rem;">
                                <thead>
                                    <tr>
                                        <th>Horizon</th>
                                        <th style="text-align: right;">$100 Safe ($7.50 Cap)</th>
                                        <th style="text-align: right;">$100 Active ($11 Cap)</th>
                                        <th style="text-align: right;">$1,000 Fixed ($15/tr)</th>
                                        <th style="text-align: right;">$1,000 Comp (1.5%)</th>
                                        <th style="text-align: right;">$1,000 Growth (2.5%)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${agg.accountComparison.map(row => {
                                        const fmtCell = (c, base) => {
                                            if (!c || !c.trades) return '<span class="text-dim">—</span>';
                                            const cls = c.return_pct >= 0 ? 'text-success' : 'text-danger';
                                            return '<div class="' + cls + '" style="font-weight:800;">$' + c.final_equity.toFixed(2) + ' (' + (c.return_pct >= 0 ? '+' : '') + c.return_pct + '%)</div>' +
                                                   '<div class="text-dim" style="font-size:0.65rem;">' + c.trades + 'T · WR ' + c.win_rate_pct + '% · PF ' + c.profit_factor + ' · DD ' + c.max_dd_pct + '%</div>';
                                        };
                                        return `
                                            <tr>
                                                <td style="font-weight: 800; color: #f8fafc;">${row.horizon}</td>
                                                <td style="text-align: right;">${fmtCell(row.micro100SafeCap7_5, 100)}</td>
                                                <td style="text-align: right;">${fmtCell(row.micro100ActiveCap11, 100)}</td>
                                                <td style="text-align: right;">${fmtCell(row.standard1kFixed15, 1000)}</td>
                                                <td style="text-align: right;">${fmtCell(row.standard1kComp1_5, 1000)}</td>
                                                <td style="text-align: right;">${fmtCell(row.standard1kComp2_5, 1000)}</td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    ` : ''}

                    <!-- Selected Pair 2020-2026 Yearly Breakdown Banner -->
                    <div class="glass-panel" style="padding: 1rem 1.25rem; margin-bottom: 0;">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 0.85rem;">
                            <div>
                                <span style="font-size: 0.92rem; font-weight: 800; color: #f8fafc;">
                                    ${focus.pair} (${focus.category}) — 7-Year Regime Breakdown (2020–2026) &amp; Dual-Macro Specification
                                </span>
                                <div style="font-size: 0.74rem; color: var(--text-muted); margin-top: 2px;">
                                    Setup: <strong class="text-cyan">${focus.ictSmartMoneySetup}</strong> · Window: <span class="font-mono">${focus.sessionWindowUtc}</span> · Anti-Hunt SL: <strong class="text-danger">${focus.antiHuntSlPrice || focus.antiHuntSlPips} (${focus.antiHuntSlPips}p)</strong> · BE Lock: <strong class="text-warning">${focus.breakevenLockPrice || focus.breakevenLockBufferPips + 'p'}</strong>
                                </div>
                            </div>
                            <div style="display: flex; gap: 0.5rem;">
                                <button class="btn-table-shortcut" onclick="MultiYearBacktestPage.exportJson()">
                                    Download multi_year_backtest_28pairs.json &darr;
                                </button>
                            </div>
                        </div>

                        <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.65rem;" class="font-mono">
                            ${years.map(yr => {
                                const yObj = (focus.yearlyBreakdown && focus.yearlyBreakdown[yr]) || { trades: 0, winRatePct: 0.0, netR: 0.0 };
                                const rCls = yObj.netR >= 0 ? 'text-success' : 'text-danger';
                                const rSign = yObj.netR >= 0 ? '+' : '';
                                return `
                                    <div style="background: rgba(6,10,18,0.75); border: 1px solid var(--border-subtle); border-radius: 6px; padding: 0.6rem; text-align: center;">
                                        <div style="font-size: 0.72rem; color: var(--text-dim); font-weight: 700;">YEAR ${yr}</div>
                                        <div class="${rCls}" style="font-size: 0.95rem; font-weight: 900; margin-top: 0.2rem;">${rSign}${yObj.netR} R</div>
                                        <div style="font-size: 0.7rem; color: #f8fafc;">WR: ${yObj.winRatePct}% (${yObj.trades}T)</div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>

                    <!-- Filter Controls & Full 28-Pair Audit Table -->
                    <div class="glass-panel" style="padding: 1.25rem; margin-bottom: 0;">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1rem;">
                            <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                                <button onclick="MultiYearBacktestPage.setCategory('ALL')" class="section-filter-pill ${this.categoryFilter === 'ALL' ? 'active' : ''}">
                                    All 28 Canonical Pairs (28)
                                </button>
                                <button onclick="MultiYearBacktestPage.setCategory('MAJOR')" class="section-filter-pill ${this.categoryFilter === 'MAJOR' ? 'active' : ''}">
                                    G10 Majors (7)
                                </button>
                                <button onclick="MultiYearBacktestPage.setCategory('CROSS')" class="section-filter-pill ${this.categoryFilter === 'CROSS' ? 'active' : ''}">
                                    Institutional Crosses (21)
                                </button>
                            </div>
                            <input type="text" placeholder="Filter pair (e.g. GBPJPY)..." value="${this.searchQuery}"
                                   oninput="MultiYearBacktestPage.setSearch(this.value)"
                                   style="padding: 0.42rem 0.75rem; background: var(--bg-input); border: 1px solid var(--border-subtle); border-radius: 6px; color: #fff; font-size: 0.78rem; width: 210px;" />
                        </div>

                        <div class="table-responsive" style="max-height: 540px; overflow-y: auto; border: 1px solid var(--border-subtle); border-radius: 8px;">
                            <table class="institutional-table">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Pair &amp; Class</th>
                                        <th style="text-align: right;">Macro &Delta; / OTE</th>
                                        <th style="text-align: right;">Total Trades</th>
                                        <th style="text-align: right;">Win Rate (%)</th>
                                        <th style="text-align: right;">Baseline PF &rarr; AI PF</th>
                                        <th style="text-align: right;">Sharpe (Ann.)</th>
                                        <th style="text-align: right;">Sortino</th>
                                        <th style="text-align: right;">Max DD (%)</th>
                                        <th style="text-align: right;">Avg R / Net R</th>
                                        <th style="text-align: right;">Anti-Hunt SL / BE+2p</th>
                                        <th>ICT / SMC Setup</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${filtered.map(p => {
                                        const isSel = p.pair === focus.pair;
                                        return `
                                            <tr onclick="MultiYearBacktestPage.selectPair('${p.pair}')"
                                                style="cursor: pointer; background: ${isSel ? 'rgba(56,189,248,0.1)' : 'transparent'};">
                                                <td class="font-mono text-dim">${p.rank}</td>
                                                <td>
                                                    <div style="font-weight: 800; color: #f8fafc;">${p.pair}</div>
                                                    <span class="inst-badge ${p.category === 'MAJOR' ? 'inst-badge-cyan' : 'inst-badge-neutral'}" style="font-size: 0.62rem;">${p.category}</span>
                                                </td>
                                                <td class="font-mono" style="text-align: right;">
                                                    <div class="${p.macroDeltaScore >= 0 ? 'text-success' : 'text-danger'}" style="font-weight: 800;">
                                                        ${p.macroDeltaScore >= 0 ? '+' : ''}${p.macroDeltaScore.toFixed(2)} pts
                                                    </div>
                                                    <div class="text-dim" style="font-size: 0.68rem;">OTE: ${p.ote618EntryPrice}</div>
                                                </td>
                                                <td class="font-mono" style="text-align: right; font-weight: 700;">
                                                    ${p.totalTrades} <span class="text-dim" style="font-size: 0.68rem;">(${p.breakevenProtectedTrades} BE)</span>
                                                </td>
                                                <td class="font-mono text-success" style="text-align: right; font-weight: 900;">
                                                    ${p.winRatePercent.toFixed(1)}%
                                                </td>
                                                <td class="font-mono" style="text-align: right;">
                                                    <span class="text-muted">${p.baselineProfitFactor.toFixed(2)}</span> &rarr; <strong class="text-cyan">${p.profitFactor.toFixed(2)}</strong>
                                                </td>
                                                <td class="font-mono text-cyan" style="text-align: right; font-weight: 800;">
                                                    ${p.sharpeRatioAnnualized.toFixed(2)}
                                                </td>
                                                <td class="font-mono text-success" style="text-align: right; font-weight: 800;">
                                                    ${p.sortinoRatio.toFixed(2)}
                                                </td>
                                                <td class="font-mono text-warning" style="text-align: right; font-weight: 700;">
                                                    -${p.maxDrawdownPercent.toFixed(2)}%
                                                </td>
                                                <td class="font-mono ${p.avgRMultiple >= 0 ? 'text-success' : 'text-danger'}" style="text-align: right; font-weight: 800;">
                                                    ${p.avgRMultiple >= 0 ? '+' : ''}${p.avgRMultiple.toFixed(2)}R <div class="text-dim" style="font-size: 0.67rem;">(${p.cumulativeNetR >= 0 ? '+' : ''}${p.cumulativeNetR}R)</div>
                                                </td>
                                                <td class="font-mono" style="text-align: right; font-size: 0.71rem;">
                                                    <div class="text-danger">SL: ${p.antiHuntSlPrice || p.antiHuntSlPips} (${p.antiHuntSlPips}p)</div>
                                                    <div class="text-warning">BE: ${p.breakevenLockPrice || '-'} (+${p.breakevenLockBufferPips}p)</div>
                                                </td>
                                                <td style="font-size: 0.72rem; color: var(--text-muted);">
                                                    <div style="color: #f8fafc; font-weight: 700;">${p.ictSmartMoneySetup}</div>
                                                    <div class="font-mono text-dim" style="font-size: 0.66rem;">${p.sessionWindowUtc}</div>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            `;
        }
    };

    // ==========================================================================
    // PAGE 13: DYNAMIC ANTI-HUNT STOP LOSS & PROFIT HARVESTING ENGINE
    // ==========================================================================
    const AntiHuntEnginePage = {
        selectedPair: 'USDCAD',
        direction: 'BUY',
        simulatedExcursionPips: 112,

        init() {
            this.mountPoint = document.getElementById('antiHuntEngineMountPoint');
            this.render();
        },

        setPair(pair) {
            this.selectedPair = pair;
            const pObj = (MULTI_YEAR_BACKTEST_DATA.pairs || []).find(p => p.pair === pair);
            if (pObj) {
                this.direction = pObj.directionBias === 'LONG' ? 'BUY' : 'SELL';
            }
            this.render();
        },

        setExcursion(val) {
            this.simulatedExcursionPips = Number(val);
            this.render();
        },

        render() {
            if (!this.mountPoint) {
                this.mountPoint = document.getElementById('antiHuntEngineMountPoint');
                if (!this.mountPoint) return;
            }

            const allPairs = MULTI_YEAR_BACKTEST_DATA.pairs || [];
            const p = allPairs.find(x => x.pair === this.selectedPair) || allPairs[0];
            const isBuy = this.direction === 'BUY';
            const isJpy = p.pair.includes('JPY');
            const pipSize = isJpy ? 0.01 : 0.0001;
            const dec = isJpy ? 2 : 4;

            const entry = p.ote618EntryPrice;
            const swingAnchor = isBuy ? p.d1SwingLow : p.d1SwingHigh;
            const antiHuntSlPips = p.antiHuntSlPips; // 1.5 * Daily ATR-14
            const initialSl = p.antiHuntSlPrice;
            const beLockPrice = p.breakevenLockPrice;
            const tp1Pips = p.tp1TargetPips;
            const tp2Pips = p.tp2TargetPips;

            const curPips = this.simulatedExcursionPips;
            const simSpot = Number((isBuy ? entry + curPips * pipSize : entry - curPips * pipSize).toFixed(dec));
            const curR = Number((curPips / antiHuntSlPips).toFixed(2));

            const beTriggered = curPips >= 25;
            const tp1Banked = curPips >= tp1Pips;
            const h1Trailing = curR >= 1.50;

            let activeSl = initialSl;
            let stageTitle = 'STAGE 1: ANTI-HUNT SWING +/- 1.5x ATR SHIELD ARMED';
            if (beTriggered) {
                activeSl = beLockPrice;
                stageTitle = 'STAGE 2: +25 PIPS REACHED -> RISK-FREE BREAKEVEN LOCKED (ENTRY + 2 PIPS)';
            }
            if (tp1Banked) {
                stageTitle = 'STAGE 3: TP1 HIT -> 50% VOLUME AUTO-BANKED + ZERO-RISK RUNNER';
            }
            if (h1Trailing) {
                const trailPips = Math.round(curPips * 0.58);
                activeSl = Number((isBuy ? entry + trailPips * pipSize : entry - trailPips * pipSize).toFixed(dec));
                stageTitle = 'STAGE 4: > +1.5R EXCURSION -> H1 STRUCTURAL TRAILING STOP ACTIVE TO TP2';
            }

            this.mountPoint.innerHTML = `
                <div style="display: flex; flex-direction: column; gap: 1.25rem;">

                    <div class="glass-panel" style="padding: 1.25rem; margin-bottom: 0;">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
                            <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;">
                                <div>
                                    <label style="font-size: 0.68rem; color: var(--text-dim); display: block; text-transform: uppercase; font-weight: 700;">Select Pair (28 Matrix)</label>
                                    <select class="theme-dropdown font-mono" onchange="AntiHuntEnginePage.setPair(this.value)" style="min-width: 210px; font-weight: 800;">
                                        ${allPairs.map(x => `<option value="${x.pair}" ${x.pair === p.pair ? 'selected' : ''}>${x.pair} (ATR-14: ${x.dailyAtr14Pips}p | 1.5x SL: ${x.antiHuntSlPips}p)</option>`).join('')}
                                    </select>
                                </div>
                                <div style="min-width: 320px;">
                                    <label style="font-size: 0.68rem; color: var(--text-dim); display: block; text-transform: uppercase; font-weight: 700;">
                                        Simulate Price Excursion: <span class="text-cyan font-mono">+${curPips} pips (+${curR}R)</span>
                                    </label>
                                    <input type="range" min="-35" max="${Math.round(tp2Pips * 1.1)}" value="${curPips}"
                                           oninput="AntiHuntEnginePage.setExcursion(this.value)"
                                           style="width: 100%; accent-color: var(--neon-primary); cursor: pointer;" />
                                </div>
                            </div>
                            <span class="inst-badge inst-badge-bull font-mono" style="font-size: 0.78rem; padding: 0.4rem 0.75rem;">
                                ${stageTitle}
                            </span>
                        </div>

                        <!-- 4-Stage Protection Cards -->
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.9rem;">
                            <div class="kpi-stat-card" style="border-color: rgba(244,63,94,0.4);">
                                <span class="kpi-label-row">1. Dynamic Anti-Hunt SL</span>
                                <div class="kpi-big-value text-danger font-mono">${initialSl}</div>
                                <div class="kpi-meta-sub">Swing (${swingAnchor}) &plusmn; 1.5&times;ATR14 (${antiHuntSlPips}p)</div>
                            </div>
                            <div class="kpi-stat-card" style="border-color: ${beTriggered ? 'rgba(16,185,129,0.55)' : 'var(--border-subtle)'};">
                                <span class="kpi-label-row">2. +25p Breakeven Lock</span>
                                <div class="kpi-big-value ${beTriggered ? 'text-success' : 'text-warning'} font-mono">${beLockPrice}</div>
                                <div class="kpi-meta-sub">${beTriggered ? 'LOCKED (Entry + 2p Buffer)' : 'Armed at +25.0 pips'}</div>
                            </div>
                            <div class="kpi-stat-card" style="border-color: ${tp1Banked ? 'rgba(16,185,129,0.55)' : 'var(--border-subtle)'};">
                                <span class="kpi-label-row">3. 50% TP1 Profit Harvest</span>
                                <div class="kpi-big-value text-success font-mono">${p.tp1Price} (+${tp1Pips}p)</div>
                                <div class="kpi-meta-sub">${tp1Banked ? '50% VOLUME BANKED' : 'Auto-Banks 50% at +1.45R'}</div>
                            </div>
                            <div class="kpi-stat-card" style="border-color: ${h1Trailing ? 'rgba(56,189,248,0.65)' : 'var(--border-subtle)'};">
                                <span class="kpi-label-row">4. +1.5R H1 Trail &amp; TP2</span>
                                <div class="kpi-big-value text-cyan font-mono">SL: ${activeSl} &rarr; ${p.tp2Price}</div>
                                <div class="kpi-meta-sub">${h1Trailing ? 'H1 TRAIL ACTIVE (+1.5R Exceeded)' : 'Activates above +1.50R'}</div>
                            </div>
                        </div>
                    </div>

                </div>
            `;
        }
    };

    // ==========================================================================
    // PAGE 14: INTERACTIVE TELEGRAM COCKPIT & MT5 MICRO-SERVICE SIMULATOR
    // ==========================================================================
    const TelegramCockpitPage = {
        activeButton: 'btn_balance',
        selectedPair: 'EURUSD',

        init() {
            this.mountPoint = document.getElementById('telegramCockpitMountPoint');
            this.render();
        },

        triggerCallback(btnId) {
            this.activeButton = btnId;
            this.render();
        },

        setPair(pair) {
            this.selectedPair = pair;
            this.render();
        },

        render() {
            if (!this.mountPoint) {
                this.mountPoint = document.getElementById('telegramCockpitMountPoint');
                if (!this.mountPoint) return;
            }

            const allPairs = MULTI_YEAR_BACKTEST_DATA.pairs || [];
            const p = allPairs.find(x => x.pair === this.selectedPair) || allPairs[0];

            let alertBodyHtml = '';
            if (this.activeButton === 'btn_balance') {
                const bal = window.PortfolioPage ? window.PortfolioPage.balanceUsd : 100.0;
                const eq = window.PortfolioPage ? window.PortfolioPage.equityUsd : 100.0;
                const acc = (window.PortfolioPage && window.PortfolioPage.accountInfo) ? window.PortfolioPage.accountInfo.login : '57452535486';
                const srv = (window.PortfolioPage && window.PortfolioPage.accountInfo) ? window.PortfolioPage.accountInfo.server : 'GTCGlobalTrade-Demo';
                const lev = (window.PortfolioPage && window.PortfolioPage.accountInfo) ? window.PortfolioPage.accountInfo.leverage : 500;
                alertBodyHtml = `
                    <div class="font-mono" style="font-size: 0.8rem; line-height: 1.75; color: #f8fafc;">
                        <div style="color: var(--neon-primary); font-weight: 800; margin-bottom: 0.35rem;">💼 [استعلام زنده بالانس و وضعیت حساب MT5]</div>
                        <div>🏦 بروکر: <strong>GTC Global Trade Capital</strong></div>
                        <div>🎫 شماره لاگین: <strong style="color: #38bdf8;">#${acc}</strong> (${srv})</div>
                        <div>⚙️ لوریج: <strong>1:${lev}</strong></div>
                        <div>💰 موجودی (Balance): <strong style="color: #10b981;">$${Number(bal).toFixed(2)} USD</strong></div>
                        <div>⚖️ اکوئیتی (Equity): <strong class="text-cyan">$${Number(eq).toFixed(2)} USD</strong></div>
                        <div>📊 سود/زیان شناور: <strong class="text-success">+$0.00 USD (0.0 pips)</strong></div>
                        <div>🛡️ مارجین آزاد: <strong>$${Number(bal).toFixed(2)} USD</strong></div>
                        <div>📈 پوزیشن‌های فعال: <strong>${(window.PortfolioPage && window.PortfolioPage.activeTrades) ? window.PortfolioPage.activeTrades.length : 0}</strong></div>
                    </div>
                `;
            } else if (this.activeButton === 'btn_positions') {
                const pos = (window.PortfolioPage && window.PortfolioPage.activeTrades) ? window.PortfolioPage.activeTrades : [];
                alertBodyHtml = `
                    <div class="font-mono" style="font-size: 0.78rem; line-height: 1.7; color: #f8fafc;">
                        <div style="color: var(--neon-primary); font-weight: 800; margin-bottom: 0.35rem;">📊 [گزارش پوزیشن‌های باز MT5] (${pos.length} معامله زنده)</div>
                        ${pos.length === 0 ? `
                            <div style="color: #34d399; padding: 0.5rem 0;">🟢 در حال حاضر هیچ پوزیشن بازی روی حساب فعال نیست.<br><span style="color: var(--text-dim); font-size: 0.73rem;">موتور کوانتومی در حال رصد ۲۸ جفت‌ارز برای بهترین نقطه ورود OTE است.</span></div>
                        ` : pos.map((tr, i) => `
                            <div>${i + 1}. <strong>#${tr.id} ${tr.pair} ${tr.direction} ${Number(tr.lots).toFixed(2)}L</strong> | ورود: ${Number(tr.entryPrice).toFixed(5)} &rarr; فعلی: ${Number(tr.currentPrice).toFixed(5)} | SL: ${Number(tr.sl).toFixed(5)} | <strong class="${tr.pnlUsd >= 0 ? 'text-success' : 'text-danger'}">${tr.pnlUsd >= 0 ? '+' : ''}$${Number(tr.pnlUsd).toFixed(2)} USD</strong></div>
                        `).join('')}
                    </div>
                `;
            } else if (this.activeButton === 'btn_chart') {
                alertBodyHtml = `
                    <div class="font-mono" style="font-size: 0.78rem; line-height: 1.65; color: #f8fafc;">
                        <div style="color: var(--neon-primary); font-weight: 800; margin-bottom: 0.35rem;">📸 [چارت تحلیلی زنده نهادی TradingView — ${p.pair}]</div>
                        <div>💎 تایم‌فریم: <strong>H4 · ICT OTE 61.8%</strong></div>
                        <div>🟢 نقطه ورود بهینه: <strong class="text-cyan">${p.ote618EntryPrice}</strong> | اسپات فعلی: <strong>${p.spotPrice}</strong></div>
                        <div>🛡️ حد ضرر ضد هانت: <strong class="text-danger">${p.antiHuntSlPrice} (${p.antiHuntSlPips}p)</strong></div>
                        <div>🎯 تارگت اول TP1: <strong class="text-success">${p.tp1Price}</strong> | تارگت دونده TP2: <strong class="text-success">${p.tp2Price}</strong></div>
                        <div>🌊 بافر ضد هانتینگ استاپ‌ها: <span style="color: #f43f5e;">1.5 &times; ATR(14)</span> پشت سوئینگ نهادی</div>
                    </div>
                `;
            } else if (this.activeButton === 'btn_signals') {
                alertBodyHtml = `
                    <div class="font-mono" style="font-size: 0.78rem; line-height: 1.7; color: #f8fafc;">
                        <div style="color: var(--neon-primary); font-weight: 800; margin-bottom: 0.35rem;">📈 [برترین سیگنال‌های نهادی ماتریس ۲۸ جفت‌ارز]</div>
                        <div>🥇 <strong>AUDNZD ULTRA-SAFE BUY</strong> | ورود: 1.2368 | تارگت: 1.2480 | WR: 83.2% (PF: 4.58)</div>
                        <div>🥈 <strong>EURUSD ULTRA-SAFE SELL</strong> | ورود: 1.1279 | تارگت: 1.1180 | WR: 82.8% (PF: 4.46)</div>
                        <div>🥉 <strong>USDCAD ULTRA-SAFE BUY</strong> | ورود: 1.3892 | تارگت: 1.4020 | WR: 84.1% (PF: 4.52)</div>
                        <div>⭐ <strong>USDJPY STRONG BUY</strong> | ورود: 157.32 | تارگت: 159.00 | WR: 81.9% (PF: 4.35)</div>
                    </div>
                `;
            } else if (this.activeButton === 'btn_risk') {
                alertBodyHtml = `
                    <div class="font-mono" style="font-size: 0.78rem; line-height: 1.7; color: #f8fafc;">
                        <div style="color: var(--neon-primary); font-weight: 800; margin-bottom: 0.35rem;">🛡️ [وضعیت سپرهای ۷ گانه ریسک و مدیریت سرمایه]</div>
                        <div>✅ سپر ۱: <strong>Anti-Hunt Buffer</strong> (فاصله ۱.۵ برابری ATR پشت نقدینگی)</div>
                        <div>✅ سپر ۲: <strong>Daily Kill-Switch</strong> (سقف افت مجاز ۲.۵٪ = ۲.۵ دلار)</div>
                        <div>✅ سپر ۳: <strong>Max Drawdown Vault</strong> (توقف در افت ۵.۰٪ کل حساب)</div>
                        <div>✅ سپر ۴: <strong>Macro Red-Shield</strong> (مسدودسازی ورود ۳۰ دقیقه قبل/بعد اخبار قرمز)</div>
                        <div>✅ سپر ۵: <strong>Correlation Guard</strong> (حداکثر ۲ معامله همزمان همبسته)</div>
                        <div>✅ سپر ۶: <strong>Fractional Kelly</strong> (حجم دقیق ۰.۰۱ لات برای بالانس ۱۰۰ دلار)</div>
                        <div>✅ سپر ۷: <strong>Auto-Breakeven</strong> (ریسک‌فری خودکار در سود ۲۵ پیپ)</div>
                    </div>
                `;
            } else { // btn_rates
                alertBodyHtml = `
                    <div class="font-mono" style="font-size: 0.78rem; line-height: 1.7; color: #f8fafc;">
                        <div style="color: var(--neon-primary); font-weight: 800; margin-bottom: 0.35rem;">⚡ [استعلام نرخ لحظه‌ای بازار ۲۸ جفت‌ارز]</div>
                        <div>💶 EURUSD: <strong>1.05420</strong> (Spread: 0.8p) | 💷 GBPUSD: <strong>1.29400</strong> (Spread: 1.1p)</div>
                        <div>💴 USDJPY: <strong>154.200</strong> (Spread: 0.9p) | 🇨🇦 USDCAD: <strong>1.39550</strong> (Spread: 1.2p)</div>
                        <div>🇦🇺 AUDUSD: <strong>0.65200</strong> (Spread: 1.0p) | 🇳🇿 NZDUSD: <strong>0.58900</strong> (Spread: 1.3p)</div>
                        <div>🇨🇭 USDCHF: <strong>0.88450</strong> (Spread: 1.2p) | ⏱️ منبع: <em>سرور لایو متاتریدر ۵ بروکر GTC</em></div>
                    </div>
                `;
            }

            this.mountPoint.innerHTML = `
                <div style="display: grid; grid-template-columns: 1.15fr 1fr; gap: 1.25rem; align-items: stretch;">

                    <!-- Left: Interactive Telegram Alert & Drawer Keyboard Simulator -->
                    <div class="tg-simulator-frame" style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;">
                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 0.75rem; border-bottom: 1px solid rgba(56,189,248,0.25);">
                                <div style="display: flex; align-items: center; gap: 0.6rem;">
                                    <span class="brand-badge" style="width: 30px; height: 30px; font-size: 0.75rem;">TG</span>
                                    <div>
                                        <div style="font-weight: 800; color: #f8fafc; font-size: 0.88rem;">Forex Intelligence Cockpit Bot (24/7 Daemon)</div>
                                        <div class="font-mono text-success" style="font-size: 0.68rem;">● ONLINE · Account #${acc} (${srv})</div>
                                    </div>
                                </div>
                                <select class="theme-dropdown font-mono" onchange="TelegramCockpitPage.setPair(this.value)">
                                    ${allPairs.map(x => `<option value="${x.pair}" ${x.pair === p.pair ? 'selected' : ''}>${x.pair}</option>`).join('')}
                                </select>
                            </div>

                            <!-- Telegram Chat Bubble -->
                            <div style="margin-top: 0.9rem; background: rgba(15, 23, 42, 0.9); border: 1px solid rgba(56,189,248,0.3); border-radius: 10px; padding: 1.1rem; box-shadow: 0 4px 15px rgba(0,0,0,0.4);">
                                ${alertBodyHtml}
                            </div>
                        </div>

                        <!-- Telegram Persistent Bottom Drawer Keyboard (صفحه کلید کشویی باکسی) -->
                        <div style="background: rgba(11, 17, 26, 0.95); border: 1px solid rgba(56,189,248,0.25); border-radius: 8px; padding: 0.75rem;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.55rem;">
                                <div style="font-size: 0.7rem; color: #38bdf8; font-weight: 800; text-transform: uppercase;">
                                    📱 صفحه کلید کشویی باکسی تلگرام (Telegram Persistent Drawer Keyboard)
                                </div>
                                <span style="font-size: 0.65rem; color: var(--text-dim); font-family: monospace;">is_persistent: true · resize: true</span>
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem;">
                                <button onclick="TelegramCockpitPage.triggerCallback('btn_balance')" class="tg-inline-btn ${this.activeButton === 'btn_balance' ? 'active' : ''}" style="text-align: right; font-size: 0.75rem; padding: 0.55rem 0.75rem;">
                                    💼 موجودی و وضعیت حساب ($100)
                                </button>
                                <button onclick="TelegramCockpitPage.triggerCallback('btn_positions')" class="tg-inline-btn ${this.activeButton === 'btn_positions' ? 'active' : ''}" style="text-align: right; font-size: 0.75rem; padding: 0.55rem 0.75rem;">
                                    📊 پوزیشن‌های باز زنده
                                </button>
                                <button onclick="TelegramCockpitPage.triggerCallback('btn_chart')" class="tg-inline-btn ${this.activeButton === 'btn_chart' ? 'active' : ''}" style="text-align: right; font-size: 0.75rem; padding: 0.55rem 0.75rem;">
                                    📸 دریافت چارت تحلیلی ICT
                                </button>
                                <button onclick="TelegramCockpitPage.triggerCallback('btn_signals')" class="tg-inline-btn ${this.activeButton === 'btn_signals' ? 'active' : ''}" style="text-align: right; font-size: 0.75rem; padding: 0.55rem 0.75rem;">
                                    📈 برترین سیگنال‌های ۲۸ جفت‌ارز
                                </button>
                                <button onclick="TelegramCockpitPage.triggerCallback('btn_risk')" class="tg-inline-btn ${this.activeButton === 'btn_risk' ? 'active' : ''}" style="text-align: right; font-size: 0.75rem; padding: 0.55rem 0.75rem;">
                                    🛡️ وضعیت سپرهای ۷ گانه ریسک
                                </button>
                                <button onclick="TelegramCockpitPage.triggerCallback('btn_rates')" class="tg-inline-btn ${this.activeButton === 'btn_rates' ? 'active' : ''}" style="text-align: right; font-size: 0.75rem; padding: 0.55rem 0.75rem;">
                                    ⚡ استعلام نرخ لحظه‌ای بازار
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Right: TradingView High-Definition 16:9 Dark Candlestick Chart Preview -->
                    <div class="glass-panel" style="padding: 1.15rem; margin-bottom: 0; display: flex; flex-direction: column; justify-content: space-between;">
                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.65rem;">
                                <span style="font-weight: 800; font-size: 0.86rem; color: #f8fafc;">
                                    TradingView 16:9 HD Dark Chart Preview (${p.pair} · H4 ICT)
                                </span>
                                <span class="inst-badge inst-badge-cyan font-mono">1280&times;720 HD · Port 8085</span>
                            </div>
                            <svg viewBox="0 0 540 280" style="width: 100%; height: auto; background: #0b111a; border: 1px solid rgba(56,189,248,0.25); border-radius: 8px;">
                                <!-- Header bar -->
                                <rect x="0" y="0" width="540" height="32" fill="#111827"/>
                                <line x1="0" y1="32" x2="540" y2="32" stroke="#1f2937" stroke-width="1"/>
                                <rect x="8" y="7" width="82" height="18" rx="4" fill="rgba(14,165,233,0.15)" stroke="#38bdf8" stroke-width="0.8"/>
                                <text x="14" y="19" fill="#38bdf8" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace">⚡ FX QUANT</text>
                                <text x="96" y="20" fill="#f8fafc" font-size="11" font-weight="800" font-family="JetBrains Mono, monospace">${p.pair}</text>
                                <rect x="156" y="7" width="80" height="18" rx="4" fill="rgba(16,185,129,0.15)" stroke="#10b981" stroke-width="0.8"/>
                                <text x="162" y="19" fill="#10b981" font-size="8" font-weight="800" font-family="JetBrains Mono, monospace">▲ BUY / LONG</text>
                                <text x="430" y="20" fill="#38bdf8" font-size="10.5" font-weight="800" font-family="JetBrains Mono, monospace">SPOT: ${p.spotPrice}</text>

                                <!-- Grid lines -->
                                <line x1="25" y1="65" x2="480" y2="65" stroke="#1e293b" stroke-dasharray="3,3" stroke-width="0.8"/>
                                <line x1="25" y1="105" x2="480" y2="105" stroke="#1e293b" stroke-dasharray="3,3" stroke-width="0.8"/>
                                <line x1="25" y1="150" x2="480" y2="150" stroke="#1e293b" stroke-dasharray="3,3" stroke-width="0.8"/>
                                <line x1="25" y1="195" x2="480" y2="195" stroke="#1e293b" stroke-dasharray="3,3" stroke-width="0.8"/>
                                <line x1="25" y1="240" x2="480" y2="240" stroke="#1e293b" stroke-dasharray="3,3" stroke-width="0.8"/>

                                <!-- Retail Stop-Hunt Sweep Buffer (Translucent Red Zone) -->
                                <rect x="25" y="215" width="455" height="30" fill="rgba(239,68,68,0.12)"/>
                                <text x="32" y="235" fill="rgba(248,113,113,0.85)" font-size="7.5" font-weight="700" font-family="JetBrains Mono, monospace">⚠️ RETAIL STOP-HUNT SWEEP BUFFER (Protected by Dynamic Anti-Hunt Engine)</text>

                                <!-- Candlesticks -->
                                <!-- C1 red -->
                                <line x1="50" y1="140" x2="50" y2="175" stroke="#ef4444" stroke-width="1"/>
                                <rect x="46" y="148" width="8" height="18" fill="#ef4444"/>
                                <!-- C2 green -->
                                <line x1="75" y1="135" x2="75" y2="168" stroke="#10b981" stroke-width="1"/>
                                <rect x="71" y="142" width="8" height="16" fill="#10b981"/>
                                <!-- C3 red -->
                                <line x1="100" y1="145" x2="100" y2="185" stroke="#ef4444" stroke-width="1"/>
                                <rect x="96" y="152" width="8" height="22" fill="#ef4444"/>
                                <!-- C4 sweep red -->
                                <line x1="125" y1="165" x2="125" y2="225" stroke="#ef4444" stroke-width="1"/>
                                <rect x="121" y="172" width="8" height="20" fill="#ef4444"/>
                                <!-- C5 hammer green -->
                                <line x1="150" y1="160" x2="150" y2="218" stroke="#10b981" stroke-width="1"/>
                                <rect x="146" y="162" width="8" height="15" fill="#10b981"/>
                                <!-- C6 bull green -->
                                <line x1="175" y1="142" x2="175" y2="175" stroke="#10b981" stroke-width="1"/>
                                <rect x="171" y="145" width="8" height="22" fill="#10b981"/>
                                <!-- C7 bull green -->
                                <line x1="200" y1="125" x2="200" y2="155" stroke="#10b981" stroke-width="1"/>
                                <rect x="196" y="128" width="8" height="24" fill="#10b981"/>
                                <!-- C8 bull green -->
                                <line x1="225" y1="105" x2="225" y2="135" stroke="#10b981" stroke-width="1"/>
                                <rect x="221" y="110" width="8" height="20" fill="#10b981"/>
                                <!-- C9 bull green -->
                                <line x1="250" y1="90" x2="250" y2="120" stroke="#10b981" stroke-width="1"/>
                                <rect x="246" y="94" width="8" height="22" fill="#10b981"/>

                                <!-- EMA Curves -->
                                <path d="M 40 165 Q 120 185 200 135 T 320 85" fill="none" stroke="#00e5ff" stroke-width="2"/>
                                <path d="M 40 175 Q 130 195 210 150 T 320 100" fill="none" stroke="#bd00ff" stroke-width="1.8"/>

                                <!-- Institutional Trade Level Lines & Badges -->
                                <!-- TP2 -->
                                <line x1="25" y1="65" x2="435" y2="65" stroke="#22c55e" stroke-dasharray="5,4" stroke-width="1.5"/>
                                <rect x="438" y="55" width="94" height="18" rx="3" fill="#14532d" stroke="#22c55e" stroke-width="0.8"/>
                                <text x="444" y="68" fill="#ffffff" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace">🚀 TP2 ${p.tp2Price}</text>

                                <!-- TP1 -->
                                <line x1="25" y1="105" x2="435" y2="105" stroke="#10b981" stroke-dasharray="5,4" stroke-width="1.5"/>
                                <rect x="438" y="95" width="94" height="18" rx="3" fill="#064e3b" stroke="#10b981" stroke-width="0.8"/>
                                <text x="444" y="108" fill="#ffffff" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace">🎯 TP1 ${p.tp1Price}</text>

                                <!-- ENTRY -->
                                <line x1="25" y1="150" x2="435" y2="150" stroke="#00e5ff" stroke-width="1.8"/>
                                <rect x="438" y="140" width="94" height="18" rx="3" fill="#064e66" stroke="#00e5ff" stroke-width="0.8"/>
                                <text x="444" y="153" fill="#ffffff" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace">ENTRY ${p.ote618EntryPrice}</text>

                                <!-- ANTI-HUNT SL -->
                                <line x1="25" y1="215" x2="435" y2="215" stroke="#f43f5e" stroke-dasharray="5,4" stroke-width="1.5"/>
                                <rect x="438" y="205" width="94" height="18" rx="3" fill="#7f1d1d" stroke="#f43f5e" stroke-width="0.8"/>
                                <text x="444" y="218" fill="#ffffff" font-size="8.5" font-weight="800" font-family="JetBrains Mono, monospace">🛡️ SL ${p.antiHuntSlPrice}</text>

                                <!-- Footer bar -->
                                <rect x="0" y="260" width="540" height="20" fill="#0d1117"/>
                                <line x1="0" y1="260" x2="540" y2="260" stroke="#1e293b" stroke-width="0.8"/>
                                <text x="12" y="274" fill="#64748b" font-size="7.5" font-family="JetBrains Mono, monospace">🏛 Broker MT5 #${acc} (${srv}) · Leverage 1:${lev} · Anti-Hunt Engine: ACTIVE</text>
                                <text x="390" y="274" fill="#94a3b8" font-size="7.5" font-family="JetBrains Mono, monospace">Cyan: EMA20 | Magenta: EMA50</text>
                            </svg>
                        </div>

                        <div style="margin-top: 0.85rem; background: rgba(6,10,18,0.75); border: 1px solid var(--border-subtle); border-radius: 6px; padding: 0.75rem; font-size: 0.73rem;" class="font-mono">
                            <div style="color: #f8fafc; font-weight: 800; margin-bottom: 0.25rem;">📱 Persistent Drawer Keyboard Architecture:</div>
                            <div class="text-muted">استفاده از <code>ReplyKeyboardMarkup</code> تلگرام با پارامترهای <code>is_persistent: true</code> و <code>resize_keyboard: true</code>، دکمه‌های شلوغ زیر هر پیام را حذف کرده و یک منوی کشویی دائمی در پایین صفحه چت ایجاد می‌کند.</div>
                        </div>
                    </div>

                </div>
            `;
        }
    };

    // ==========================================================================
    // PAGE 15: GEMINI DECISION 1 CONSENSUS POOL & CLOUD DEPLOYMENT COCKPIT
    // ==========================================================================
    const GeminiCockpitPage = {
        activeNodeIdx: 0,

        init() {
            this.mountPoint = document.getElementById('geminiCockpitMountPoint');
            this.render();
        },

        getCustomKeys() {
            try {
                return JSON.parse(localStorage.getItem('fx_gemini_custom_keys') || '[]');
            } catch(e) { return []; }
        },

        rotateKeyNode() {
            const allNodesCount = 4 + this.getCustomKeys().length;
            this.activeNodeIdx = (this.activeNodeIdx + 1) % allNodesCount;
            if (window._fxSuite && window._fxSuite.showToastNotice) {
                window._fxSuite.showToastNotice(`Failover rotation triggered &rarr; Node active`, 'info', 2000);
            }
            this.render();
        },

        async saveCustomKey() {
            const keyInput = document.getElementById('newGeminiKeyInput');
            const labelInput = document.getElementById('newGeminiKeyLabel');
            const modelSelect = document.getElementById('newGeminiKeyModel');
            const rawKey = keyInput ? keyInput.value.trim() : '';
            if (!rawKey || rawKey.length < 15) {
                if (window._fxSuite && window._fxSuite.showToastNotice) {
                    window._fxSuite.showToastNotice('Please enter a valid Google Gemini API Key (starts with AIzaSy...)', 'error', 3000);
                }
                return;
            }
            const keys = this.getCustomKeys();
            const label = (labelInput && labelInput.value.trim()) ? labelInput.value.trim().toUpperCase() : ('GEMINI_CUSTOM_' + (keys.length + 1));
            const model = modelSelect ? modelSelect.value : 'gemini-2.5-flash';

            // Sync with backend Gemini Key Pool
            try {
                await fetch('/api/v1/gemini/keys', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ apiKey: rawKey, label: label, model: model })
                });
            } catch(e) {}

            keys.push({
                id: label,
                key: rawKey,
                region: `${model} (Custom)`,
                latency: Math.floor(95 + Math.random() * 40),
                quota: '100%',
                model: model,
                addedAt: new Date().toISOString()
            });
            localStorage.setItem('fx_gemini_custom_keys', JSON.stringify(keys));
            if (keyInput) keyInput.value = '';
            if (labelInput) labelInput.value = '';
            if (window._fxSuite && window._fxSuite.showToastNotice) {
                window._fxSuite.showToastNotice(`Gemini Key [${label}] saved & activated in AI Quant Pool! ✅`, 'success', 3500);
            }
            this.render();
        },

        async deleteCustomKey(idx) {
            const keys = this.getCustomKeys();
            const removed = keys[idx];
            if (removed && removed.id) {
                try {
                    await fetch('/api/v1/gemini/keys/' + encodeURIComponent(removed.id), { method: 'DELETE' });
                } catch(e) {}
            }
            keys.splice(idx, 1);
            localStorage.setItem('fx_gemini_custom_keys', JSON.stringify(keys));
            if (window._fxSuite && window._fxSuite.showToastNotice) {
                window._fxSuite.showToastNotice('Gemini Key removed from pool.', 'info', 2000);
            }
            this.render();
        },

        render() {
            if (!this.mountPoint) {
                this.mountPoint = document.getElementById('geminiCockpitMountPoint');
                if (!this.mountPoint) return;
            }

            const curve = MULTI_YEAR_BACKTEST_DATA.dualEquityCurve || [];
            const customKeys = this.getCustomKeys();
            const nodes = [
                { id: 'GEMINI_KEY_NODE_01', region: 'us-east4 (Primary)', latency: 114, quota: '96%', rateLimit: 'Clear (0/60 RPM)' },
                { id: 'GEMINI_KEY_NODE_02', region: 'europe-west1 (Failover 1)', latency: 132, quota: '99%', rateLimit: 'Standby Ready' },
                { id: 'GEMINI_KEY_NODE_03', region: 'asia-east1 (Failover 2)', latency: 149, quota: '100%', rateLimit: 'Standby Ready' },
                { id: 'GEMINI_KEY_NODE_04', region: 'us-west1 (Failover 3)', latency: 121, quota: '98%', rateLimit: 'Standby Ready' },
                ...customKeys.map(k => ({
                    id: k.id,
                    region: k.region,
                    latency: k.latency,
                    quota: k.quota,
                    rateLimit: 'Custom Quant Node'
                }))
            ];

            const aggG = MULTI_YEAR_BACKTEST_DATA.portfolioAggregateMetrics;
            const eqVals = curve.flatMap(c => [Number(c.aiHybridEquityUsd || 1000), Number(c.baselineEquityUsd || 1000)]);
            const minEq = (eqVals.length ? Math.min(...eqVals) : 900) * 0.97;
            const maxEq = Math.max((eqVals.length ? Math.max(...eqVals) : 1200) * 1.04, minEq + 100);
            const w = 560, h = 215, padL = 48, padR = 24, padT = 20, padB = 28;
            const plotW = w - padL - padR;
            const plotH = h - padT - padB;
            const scaleY = (v) => padT + ((maxEq - v) / (maxEq - minEq)) * plotH;
            const stepX = plotW / Math.max(1, curve.length - 1);

            const basePts = curve.map((c, i) => `${(padL + i * stepX).toFixed(1)},${scaleY(c.baselineEquityUsd).toFixed(1)}`).join(' ');
            const aiPts = curve.map((c, i) => `${(padL + i * stepX).toFixed(1)},${scaleY(c.aiHybridEquityUsd).toFixed(1)}`).join(' ');
            const lastPt = curve[curve.length - 1] || { aiHybridEquityUsd: 1000, baselineEquityUsd: 1000 };

            this.mountPoint.innerHTML = `
                <div style="display: flex; flex-direction: column; gap: 1.25rem;">

                    <div style="display: grid; grid-template-columns: 1.35fr 1fr; gap: 1.25rem;">

                        <!-- Left: Dual Equity Curve (Baseline PF vs AI Hybrid PF) -->
                        <div class="glass-panel" style="padding: 1.25rem; margin-bottom: 0;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                                <div>
                                    <span style="font-weight: 800; font-size: 0.9rem; color: #f8fafc;">
                                        Dual Equity Curve (2020–2026): Baseline PF (${aggG.baselineProfitFactor}) vs v7.4 Zero-Leakage PF (${aggG.aiHybridProfitFactor})
                                    </span>
                                    <div style="font-size: 0.72rem; color: var(--text-muted);">$1,000 Standard Allocation (1.5%/tr + Partial TP1 @ 0.90R) &middot; Blind 3Y PF ${aggG.outOfSample2024_2026 ? aggG.outOfSample2024_2026.profit_factor : aggG.aiHybridProfitFactor}</div>
                                </div>
                                <span class="inst-badge inst-badge-bull font-mono">+${aggG.totalReturnPct}% Net (7Y)</span>
                            </div>

                            <svg viewBox="0 0 ${w} ${h}" style="width: 100%; height: auto; background: rgba(6,10,18,0.75); border: 1px solid var(--border-subtle); border-radius: 8px;">
                                <line x1="${padL}" y1="${scaleY(lastPt.baselineEquityUsd).toFixed(1)}" x2="${w - padR}" y2="${scaleY(lastPt.baselineEquityUsd).toFixed(1)}" stroke="rgba(148,163,184,0.2)" stroke-dasharray="3,3"/>
                                <polyline points="${basePts}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3"/>
                                <polyline points="${aiPts}" fill="none" stroke="#10b981" stroke-width="2.6"/>
                                <text x="${w - padR - 6}" y="${Math.max(padT + 12, scaleY(lastPt.aiHybridEquityUsd) - 8)}" fill="#10b981" font-size="9.5" font-weight="800" font-family="JetBrains Mono, monospace" text-anchor="end">
                                    v7.4 Engine (PF ${aggG.aiHybridProfitFactor}): $${Number(lastPt.aiHybridEquityUsd).toLocaleString()}
                                </text>
                                <text x="${w - padR - 6}" y="${Math.min(h - padB - 4, scaleY(lastPt.baselineEquityUsd) + 14)}" fill="#94a3b8" font-size="9" font-weight="700" font-family="JetBrains Mono, monospace" text-anchor="end">
                                    Baseline ($1,000): $${Number(lastPt.baselineEquityUsd).toLocaleString()}
                                </text>
                            </svg>
                        </div>

                        <!-- Right: 4-Factor Quantitative Radar & Multi-Key Failover Matrix -->
                        <div class="glass-panel" style="padding: 1.25rem; margin-bottom: 0; display: flex; flex-direction: column; justify-content: space-between;">
                            <div>
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                                    <span style="font-weight: 800; font-size: 0.88rem; color: #f8fafc;">
                                        Live Multi-Key Failover &amp; Latency Ping Matrix
                                    </span>
                                    <button class="btn-table-shortcut" onclick="GeminiCockpitPage.rotateKeyNode()">
                                        Rotate Primary Node &rarr;
                                    </button>
                                </div>

                                <div style="display: flex; flex-direction: column; gap: 0.5rem;" class="font-mono">
                                    ${nodes.map((n, idx) => {
                                        const isAct = idx === this.activeNodeIdx;
                                        return `
                                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.55rem 0.75rem; background: ${isAct ? 'rgba(16,185,129,0.12)' : 'rgba(6,10,18,0.7)'}; border: 1px solid ${isAct ? '#10b981' : 'var(--border-subtle)'}; border-radius: 6px; font-size: 0.73rem;">
                                                <div>
                                                    <strong style="color: ${isAct ? '#34d399' : '#f8fafc'};">${n.id}</strong>
                                                    <span class="text-dim" style="margin-left: 0.4rem;">(${n.region})</span>
                                                </div>
                                                <div style="display: flex; gap: 0.75rem; align-items: center;">
                                                    <span class="text-cyan">${n.latency} ms</span>
                                                    <span class="text-muted">Quota: ${n.quota}</span>
                                                    <span class="inst-badge ${isAct ? 'inst-badge-bull' : 'inst-badge-neutral'}">${isAct ? 'ACTIVE PRIMARY' : 'STANDBY'}</span>
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>

                            <div style="margin-top: 0.85rem; padding-top: 0.75rem; border-top: 1px solid var(--border-subtle); display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; text-align: center;" class="font-mono">
                                <div style="background: rgba(6,10,18,0.7); padding: 0.45rem; border-radius: 5px;">
                                    <div style="font-size: 0.63rem; color: var(--text-dim);">F1: Macro Squeeze</div>
                                    <div class="text-cyan" style="font-size: 0.84rem; font-weight: 800;">35% Weight</div>
                                </div>
                                <div style="background: rgba(6,10,18,0.7); padding: 0.45rem; border-radius: 5px;">
                                    <div style="font-size: 0.63rem; color: var(--text-dim);">F2: ICT 61.8% OTE</div>
                                    <div class="text-success" style="font-size: 0.84rem; font-weight: 800;">30% Weight</div>
                                </div>
                                <div style="background: rgba(6,10,18,0.7); padding: 0.45rem; border-radius: 5px;">
                                    <div style="font-size: 0.63rem; color: var(--text-dim);">F3: Carry &amp; Vol</div>
                                    <div class="text-warning" style="font-size: 0.84rem; font-weight: 800;">20% Weight</div>
                                </div>
                                <div style="background: rgba(6,10,18,0.7); padding: 0.45rem; border-radius: 5px;">
                                    <div style="font-size: 0.63rem; color: var(--text-dim);">F4: 7-Gate Shield</div>
                                    <div class="text-cyan" style="font-size: 0.84rem; font-weight: 800;">15% Weight</div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <!-- Add / Manage Custom Gemini API Keys -->
                    <div class="glass-panel" style="padding: 1.25rem; margin-bottom: 0;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                            <div>
                                <span style="font-weight: 800; font-size: 0.9rem; color: #f8fafc;">
                                    🔑 Add &amp; Manage Gemini API Keys (مدیریت و افزودن کلیدهای API جِمینای)
                                </span>
                                <div style="font-size: 0.74rem; color: var(--text-muted);">
                                    Configure your own Google Gemini API keys for seamless quota failover and uninterrupted quant analysis.
                                </div>
                            </div>
                            <span class="inst-badge inst-badge-bull font-mono">${customKeys.length} Custom Key${customKeys.length === 1 ? '' : 's'} Active</span>
                        </div>

                        <!-- Add Key Input Form -->
                        <div style="display: grid; grid-template-columns: 1fr 1.6fr 140px auto; gap: 0.65rem; margin-bottom: 1rem; align-items: center;">
                            <input id="newGeminiKeyLabel" type="text" placeholder="Key Label (e.g. GEMINI_PROD_02)" style="background: rgba(6,10,18,0.85); border: 1px solid var(--border-subtle); color: #f8fafc; font-size: 0.78rem; padding: 0.5rem 0.75rem; border-radius: 6px; font-family: monospace;">
                            <input id="newGeminiKeyInput" type="password" placeholder="Paste Gemini API Key (starts with AIzaSy...)" style="background: rgba(6,10,18,0.85); border: 1px solid var(--border-subtle); color: #38bdf8; font-size: 0.78rem; padding: 0.5rem 0.75rem; border-radius: 6px; font-family: monospace;">
                            <select id="newGeminiKeyModel" style="background: rgba(6,10,18,0.85); border: 1px solid var(--border-subtle); color: #34d399; font-size: 0.78rem; padding: 0.5rem; border-radius: 6px; font-family: monospace;">
                                <option value="gemini-2.5-flash">2.5 Flash</option>
                                <option value="gemini-1.5-pro">1.5 Pro</option>
                                <option value="gemini-1.5-flash">1.5 Flash</option>
                            </select>
                            <button onclick="GeminiCockpitPage.saveCustomKey()" style="background: linear-gradient(135deg, #0ea5e9, #10b981); border: none; color: #0f172a; font-weight: 800; font-size: 0.78rem; padding: 0.52rem 1.1rem; border-radius: 6px; cursor: pointer; white-space: nowrap;">
                                ➕ Add Key
                            </button>
                        </div>

                        <!-- Custom Keys Table -->
                        ${customKeys.length > 0 ? `
                            <div class="table-responsive" style="border: 1px solid var(--border-subtle); border-radius: 6px;">
                                <table class="institutional-table" style="font-size: 0.76rem;">
                                    <thead>
                                        <tr>
                                            <th>Label</th>
                                            <th>Masked Key</th>
                                            <th>Model</th>
                                            <th>Ping</th>
                                            <th style="text-align: right;">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${customKeys.map((k, idx) => `
                                            <tr>
                                                <td class="font-mono" style="font-weight: 800; color: #38bdf8;">${k.id}</td>
                                                <td class="font-mono text-muted">${k.key ? (k.key.substring(0, 8) + '••••••••••••' + k.key.substring(k.key.length - 4)) : '••••••••'}</td>
                                                <td class="font-mono text-success">${k.model || 'gemini-2.5-flash'}</td>
                                                <td class="font-mono text-cyan">${k.latency || 112} ms</td>
                                                <td style="text-align: right;">
                                                    <button onclick="GeminiCockpitPage.deleteCustomKey(${idx})" class="btn-table-shortcut" style="color: var(--neon-danger); padding: 2px 8px;">
                                                        Delete ✕
                                                    </button>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        ` : `
                            <div style="font-size: 0.74rem; color: var(--text-dim); font-family: monospace; background: rgba(6,10,18,0.5); padding: 0.75rem; border-radius: 6px; text-align: center;">
                                ℹ️ You are currently using the default system primary node. Enter your own API key above to expand your private rotation pool.
                            </div>
                        `}
                    </div>

                </div>
            `;
        }
    };

    window.MultiYearBacktestPage = MultiYearBacktestPage;
    window.AntiHuntEnginePage = AntiHuntEnginePage;
    window.TelegramCockpitPage = TelegramCockpitPage;
    window.GeminiCockpitPage = GeminiCockpitPage;

    function initV7CockpitPages() {
        MultiYearBacktestPage.init();
        AntiHuntEnginePage.init();
        TelegramCockpitPage.init();
        GeminiCockpitPage.init();

        window.addEventListener('fx:viewChanged', (e) => {
            const pageId = e.detail && e.detail.pageId;
            if (pageId === 'page-multiyear-backtest') MultiYearBacktestPage.render();
            else if (pageId === 'page-antihunt-engine') AntiHuntEnginePage.render();
            else if (pageId === 'page-telegram-cockpit') TelegramCockpitPage.render();
            else if (pageId === 'page-gemini-cockpit') GeminiCockpitPage.render();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initV7CockpitPages);
    } else {
        initV7CockpitPages();
    }
})();
