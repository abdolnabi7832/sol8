#!/usr/bin/env python3
"""Comprehensive Unit & Integration Tests for Bespoke 28-Pair MTF Playbook & Auto-Trader."""

import os
import json
import shutil
import tempfile
import datetime
import unittest
from unittest.mock import patch

from backtest_engine import compute_indicators, load_historical_data
from strategy_playbook import PAIRS_28, PAIR_PLAYBOOK, compute_full_indicators
from autonomous_trader import AutonomousTrader, compute_structure_record, is_fx_trading_window_open


class MockEngine:
    def __init__(self, logs_dir):
        self.autopilot_enabled = True
        self.use_wine_bridge = False
        self.wine_bridge_ok = False
        self.logs = []
        self.orders = []
        self.mtf = {"D1": {}, "H4": {}, "H1": {}, "M15": {}}
        self.account = {
            "connected": True,
            "terminal_trade_allowed": True,
            "terminal_tradeapi_disabled": False,
            "balance": 100.0,
            "equity": 100.0,
            "margin": 0.0,
            "margin_free": 100.0,
            "margin_level": 0.0,
        }
        self.positions = []

    def get_account_summary(self):
        return dict(self.account)

    def get_live_positions(self):
        return list(self.positions)

    def get_mtf_candles_28(self, tf="D1", count=230, force=False, pairs_subset=None, blocking=False):
        cmap = self.mtf.get(tf.upper(), {})
        if pairs_subset:
            return {p: v for p, v in cmap.items() if p in pairs_subset}
        return cmap

    def sync_all_28_pairs_candles(self, count=250):
        return {"candles": self.mtf.get("D1", {}), "rates": {}}

    def execute_order(self, symbol, action, volume=0.01, sl_pips=None, tp_pips=None):
        ticket = 910000 + len(self.orders) + 1
        rec = {
            "success": True, "ticket": ticket, "symbol": symbol, "action": action,
            "volume": volume, "price": 1.1000, "sl": 1.0975, "tp": 1.1045,
            "sl_pips": sl_pips, "tp_pips": tp_pips,
        }
        self.orders.append(rec)
        return rec

    def log_event(self, msg):
        self.logs.append(msg)


def make_d1_bars(n=240, base=0.9200, step=0.0001, oversold_end=False, move_step=0.0035):
    today = datetime.datetime.now(datetime.timezone.utc).date()
    start = today - datetime.timedelta(days=n + 5)
    bars = []
    p = base
    for i in range(n):
        d = start + datetime.timedelta(days=i)
        p += step
        o, h, l, c = p - 0.0006, p + 0.0012, p - 0.0012, p
        if oversold_end:
            if n - 14 <= i <= n - 3:
                p -= move_step
                o, h, l, c = p + move_step * 0.8, p + move_step * 0.9, p - 0.0005, p
            elif i == n - 2:
                o, h, l, c = p - 0.0005, p + 0.0022, p - 0.0008, p + 0.0018
            elif i == n - 1:
                o, h, l, c = c, c + 0.0005, c - 0.0005, c + 0.0002
        bars.append({"date": d.strftime("%Y-%m-%d"), "time": d.strftime("%Y-%m-%d"), "open": round(o, 5), "high": round(h, 5), "low": round(l, 5), "close": round(c, 5), "volume": 10000})
    bars[-2]["date"] = bars[-2]["time"] = (today - datetime.timedelta(days=1)).strftime("%Y-%m-%d")
    bars[-1]["date"] = bars[-1]["time"] = today.strftime("%Y-%m-%d")
    return bars


def make_intraday_m15_london_breakout():
    """240 M15 bars in an uptrend where London 08:30 bar breaks above Asian box High."""
    today = datetime.datetime.now(datetime.timezone.utc).date()
    t0 = datetime.datetime.combine(today - datetime.timedelta(days=3), datetime.time(0, 0))
    bars = []
    p = 1.0900
    for i in range(250):
        dt = t0 + datetime.timedelta(minutes=15 * i)
        # Keep steady uptrend so EMA20>EMA50>EMA200 and ADX >= 18
        p += 0.00004
        o, h, l, c = p - 0.0002, p + 0.0003, p - 0.0003, p
        bars.append({"time": dt.strftime("%Y-%m-%d %H:%M"), "date": dt.strftime("%Y-%m-%d %H:%M"), "open": round(o, 5), "high": round(h, 5), "low": round(l, 5), "close": round(c, 5), "volume": 1500})

    # Make final day: Asian 00:00..06:45 range around 1.1000..1.1010, then bar[-2] at 08:30 breaks 1.1025!
    day_final = today
    asian_start = datetime.datetime.combine(day_final, datetime.time(0, 0))
    # Replace last 36 bars chronologically up to 08:45 UTC
    bars = bars[:-36]
    base_px = p
    for k in range(36):
        dt = asian_start + datetime.timedelta(minutes=15 * k)
        hr = dt.hour
        vol = 1200
        if hr < 7:
            o, h, l, c = base_px, base_px + 0.0008, base_px - 0.0005, base_px + 0.0002
        elif k < 34:
            # 07:00..08:15 quiet consolidation inside box before London breakout volume surge
            o, h, l, c = base_px + 0.0003, base_px + 0.0007, base_px - 0.0002, base_px + 0.0005
            vol = 1100
        elif k == 34:
            # bar[-2] = 08:30 London Breakout close ABOVE asian_hi with Institutional Volume Surge!
            o, h, l, c = base_px + 0.0005, base_px + 0.0022, base_px + 0.0004, base_px + 0.0020
            vol = 5200
        else:
            # bar[-1] forming near close
            o, h, l, c = base_px + 0.0020, base_px + 0.0023, base_px + 0.0018, base_px + 0.0021
            vol = 1400
        bars.append({"time": dt.strftime("%Y-%m-%d %H:%M"), "date": dt.strftime("%Y-%m-%d %H:%M"), "open": round(o, 5), "high": round(h, 5), "low": round(l, 5), "close": round(c, 5), "volume": vol})
    return bars


def make_h4_ny_sweep_sell():
    """Creates 220 H4 bars ending in NY 16:00 UTC sweeping London High & closing bearish."""
    today = datetime.datetime.now(datetime.timezone.utc).date()
    t0 = datetime.datetime.combine(today - datetime.timedelta(days=40), datetime.time(0, 0))
    bars = []
    p = 190.000
    for i in range(215):
        dt = t0 + datetime.timedelta(hours=4 * i)
        o, h, l, c = p, p + 0.15, p - 0.15, p + (0.04 if i % 2 == 0 else -0.04)
        bars.append({"time": dt.strftime("%Y-%m-%d %H:%M"), "date": dt.strftime("%Y-%m-%d %H:%M"), "open": o, "high": h, "low": l, "close": c, "volume": 5000})
    d_fin = today
    seq = [
        (4, 190.1, 190.2, 189.95, 190.15),
        (8, 190.15, 190.50, 190.05, 190.35),   # London 08:00-12:00 box: hi=190.50
        (12, 190.35, 190.48, 190.10, 190.30),  # London 12:00
        (16, 190.30, 190.75, 190.20, 190.25),  # bar[-2] 16:00 NY sweeps > 190.50 and closes < 190.50 bearish!
        (20, 190.25, 190.30, 190.15, 190.20),  # bar[-1] forming
    ]
    for hr, o, h, l, c in seq:
        dt = datetime.datetime.combine(d_fin, datetime.time(hr, 0))
        bars.append({"time": dt.strftime("%Y-%m-%d %H:%M"), "date": dt.strftime("%Y-%m-%d %H:%M"), "open": o, "high": h, "low": l, "close": c, "volume": 8000})
    return bars


class TestAutonomousBespokeSystem(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.engine = MockEngine(self.tmp)
        self.trader = AutonomousTrader(self.engine, self.tmp)

    def tearDown(self):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def test_all_28_pairs_present_in_playbook(self):
        self.assertEqual(len(PAIRS_28), 28)
        for p in PAIRS_28:
            self.assertIn(p, PAIR_PLAYBOOK)
            self.assertIn(PAIR_PLAYBOOK[p]["tf"], ("M15", "H1", "H4", "D1"))

    def test_pure_indicators_match_backtester_on_real_eurusd(self):
        data = load_historical_data(download_if_missing=False)
        df = data["d1"]["EURUSD"].tail(250).copy()
        bt_ind = compute_indicators(df)
        bars = [
            {"date": str(idx.date()), "time": str(idx.date()), "open": float(r["Open"]), "high": float(r["High"]), "low": float(r["Low"]), "close": float(r["Close"]), "volume": int(r["Volume"])}
            for idx, r in df.iterrows()
        ]
        pure = compute_full_indicators(bars)
        i = -2
        self.assertAlmostEqual(pure["ema20"][i], float(bt_ind["ema20"].iloc[i]), places=5)
        self.assertAlmostEqual(pure["ema50"][i], float(bt_ind["ema50"].iloc[i]), places=5)
        self.assertAlmostEqual(pure["atr14"][i], float(bt_ind["atr14"].iloc[i]), places=5)
        self.assertAlmostEqual(pure["rsi14"][i], float(bt_ind["rsi14"].iloc[i]), places=3)
        self.assertAlmostEqual(pure["z20"][i], float(bt_ind["z20"].iloc[i]), places=3)
        self.assertAlmostEqual(pure["adx14"][i], float(bt_ind["adx14"].iloc[i]), places=2)

    def test_fx_trading_window_and_structure(self):
        self.assertFalse(is_fx_trading_window_open(datetime.datetime(2026, 11, 28, 12, 0, tzinfo=datetime.timezone.utc))[0])
        self.assertFalse(is_fx_trading_window_open(datetime.datetime(2026, 11, 26, 22, 30, tzinfo=datetime.timezone.utc))[0])
        self.assertTrue(is_fx_trading_window_open(datetime.datetime(2026, 11, 26, 13, 30, tzinfo=datetime.timezone.utc))[0])
        rec = compute_structure_record("EURCHF", compute_full_indicators(make_d1_bars(220, step=0.0004)), "DAILY")
        self.assertEqual(rec["trend"], "BULLISH")

    def test_m15_london_orb_eurusd_and_news_lock_and_dedup(self):
        self.engine.mtf["D1"] = {"EURUSD": make_d1_bars(240, base=1.0800, step=0.0001)}
        self.engine.mtf["M15"] = {"EURUSD": make_intraday_m15_london_breakout()}
        eur_m15_cfg = {"tf": "M15", "arch": "VOL_BREAKOUT_ORB", "sess": "LONDON", "macro": "NONE", "vol_gate": "NONE", "mgmt": "TIGHT_BE080_TRAIL115", "sl_m": 1.6, "tp_m": 3.0, "max_hold": 80, "desc": "Test M15 ORB"}

        # News lock blocks execution
        with patch.dict("strategy_playbook.PAIR_PLAYBOOK", {"EURUSD": eur_m15_cfg}), \
             patch("autonomous_trader.is_fx_trading_window_open", return_value=(True, "OK")), \
             patch.object(self.trader, "_fetch_java_context", return_value=({"EURUSD": 2.5}, {"EUR": 3.5, "USD": 2.0}, {"USD"}, {})):
            self.trader.evaluate_and_trade_once(force=True)
            self.assertEqual(len(self.engine.orders), 0)

        # Without News Lock -> opens 0.01 BUY on M15 London ORB, then blocks duplicate!
        with patch.dict("strategy_playbook.PAIR_PLAYBOOK", {"EURUSD": eur_m15_cfg}), \
             patch("autonomous_trader.is_fx_trading_window_open", return_value=(True, "OK")), \
             patch.object(self.trader, "_fetch_java_context", return_value=({"EURUSD": 2.5}, {"EUR": 3.5, "USD": 2.0}, set(), {})):
            self.trader.evaluate_and_trade_once(force=True)
            self.assertEqual(len(self.engine.orders), 1)
            self.assertEqual(self.engine.orders[0]["symbol"], "EURUSD")
            self.assertEqual(self.engine.orders[0]["action"], "BUY")
            self.engine.positions = []
            self.trader.evaluate_and_trade_once(force=True)
            self.assertEqual(len(self.engine.orders), 1)

    def test_v73_volume_playbook_correlation_and_micro_cap(self):
        # Include live-formatted string type position ("BUY") on EURAUD (EUR+AUD exposed)
        self.engine.positions = [
            {"ticket": 210681297, "symbol": "EURAUD", "type": "BUY", "action": "BUY", "volume": 0.01, "profit": 0.59}
        ]
        # Build USDJPY M15 VSA Stop Hunt (SELL after NY sweeps London High & rejects on elevated volume)
        today = datetime.datetime.now(datetime.timezone.utc).date()
        t0 = datetime.datetime.combine(today - datetime.timedelta(days=3), datetime.time(0, 0))
        usdjpy_m15 = []
        p = 152.00
        for i in range(215):
            dt = t0 + datetime.timedelta(minutes=15 * i)
            p += 0.005
            usdjpy_m15.append({"time": dt.strftime("%Y-%m-%d %H:%M"), "date": dt.strftime("%Y-%m-%d %H:%M"), "open": p - 0.02, "high": p + 0.03, "low": p - 0.03, "close": p, "volume": 2000})
        usdjpy_m15 = usdjpy_m15[:-12]
        seq = [
            (8, 0, 153.10, 153.50, 153.00, 153.35, 2200),
            (10, 0, 153.35, 153.45, 153.15, 153.25, 2100),
            (13, 0, 153.25, 153.40, 153.10, 153.20, 2300),
            (14, 0, 153.30, 153.85, 153.25, 153.35, 4500),
            (14, 15, 153.34, 153.38, 153.28, 153.32, 2400),
        ]
        for hr, mn, o, h, l, c, vol in seq:
            dt = datetime.datetime.combine(today, datetime.time(hr, mn))
            usdjpy_m15.append({"time": dt.strftime("%Y-%m-%d %H:%M"), "date": dt.strftime("%Y-%m-%d %H:%M"), "open": o, "high": h, "low": l, "close": c, "volume": vol})

        self.engine.mtf["M15"] = {"USDJPY": usdjpy_m15}
        self.engine.mtf["H1"] = {
            "AUDNZD": make_d1_bars(240, base=1.0800, step=0.0001, oversold_end=True, move_step=0.0150),
        }
        self.engine.mtf["D1"] = {
            "USDJPY": make_d1_bars(240, base=152.00, step=0.01),
            "AUDNZD": make_d1_bars(240, base=1.0800, step=0.0001, oversold_end=True, move_step=0.0150),
        }
        vsa_jpy = {"tf": "M15", "arch": "VSA_STOP_HUNT", "sess": "NY", "macro": "SHOCK_GUARD", "vol_gate": "NONE", "mgmt": "TIGHT_BE080_TRAIL115", "sl_m": 1.5, "tp_m": 2.6, "max_hold": 64, "desc": "Test VSA"}
        fade_aud = {"tf": "H1", "arch": "EXTREME_FADE", "sess": "ALL", "macro": "NONE", "vol_gate": "NONE", "mgmt": "PURE_FIXED", "sl_m": 1.5, "tp_m": 2.4, "max_hold": 48, "desc": "Test Fade"}
        with patch.dict("strategy_playbook.PAIR_PLAYBOOK", {"USDJPY": vsa_jpy, "AUDNZD": fade_aud}), \
             patch("autonomous_trader.is_fx_trading_window_open", return_value=(True, "OK")), \
             patch.object(self.trader, "_fetch_java_context", return_value=({"USDJPY": -2.0, "AUDNZD": 1.0}, {"USD": 3.75, "JPY": 0.75, "AUD": 3.6, "NZD": 2.25}, set(), {})):
            self.trader.evaluate_and_trade_once(force=True)
        syms = [o["symbol"] for o in self.engine.orders]
        self.assertIn("USDJPY", syms)
        self.assertEqual(self.engine.orders[0]["action"], "SELL")
        self.assertNotIn("AUDNZD", syms)

    def test_volume_indicators_and_adaptive_breakeven_trailing_and_journal_sync(self):
        # 1. Verify volume indicators computed accurately on bars with real tick_volume
        bars = make_intraday_m15_london_breakout()
        ind = compute_full_indicators(bars)
        self.assertIn("rvol", ind)
        self.assertIn("vwap", ind)
        self.assertIn("obv_dir", ind)
        self.assertGreater(ind["rvol"][-2], 1.2)

        # 2. Verify Adaptive BE (+0.80R -> +0.12R lock) & Trailing triggers well before old 1.4R threshold
        import mt5_cockpit_daemon as mcd
        eng = mcd.MT5CockpitEngine.__new__(mcd.MT5CockpitEngine)
        eng.use_wine_bridge = False
        eng.is_cloud_mode = False
        eng.managed_positions_state = {}
        eng.event_logs = []
        eng.autonomous_trader = self.trader
        self.trader.state["position_meta"]["777001"] = {
            "pair": "EURUSD", "direction": "BUY", "sl_pips": 20.0,
            "be_r": 0.80, "be_lock_r": 0.12, "trail_r": 1.15, "trail_dist_r": 0.40,
            "be_locked": False, "setup": "M15:VOL_BREAKOUT_ORB(LONDON)",
        }
        mod_calls = []
        eng._modify_position_sltp = lambda t, s, sl, tp: mod_calls.append((t, s, sl, tp)) or True
        eng.log_event = lambda msg: eng.event_logs.append(msg)

        # At +17 pips (+0.85R >= 0.80R BE trigger) SL moves to +0.12R (+2.4 pips above 1.10000 = 1.10024)!
        eng._manage_open_position_risk(777001, {"ticket": 777001, "symbol": "EURUSD", "type": "BUY", "open_price": 1.10000, "current_price": 1.10170, "sl": 1.09800, "tp": 1.10380, "pips_profit": 17.0})
        self.assertEqual(len(mod_calls), 1)
        self.assertAlmostEqual(mod_calls[0][2], 1.10024, places=5)
        self.assertTrue(eng.managed_positions_state[777001]["be_set"])

        # 3. Verify Journal Pairing computes accurate R-multiples from SL risk (never pnlUsd / 20!)
        eng.use_wine_bridge = True
        eng.wine_bridge_ok = True
        eng.creds = {"login": "998877"}
        sample_deals = [
            {"position_id": 555, "symbol": "EURUSD", "entry": 0, "type": 0, "volume": 0.01, "price": 1.10000, "time": 1764000000, "profit": 0.0, "commission": 0.0, "swap": 0.0, "comment": ""},
            {"position_id": 555, "symbol": "EURUSD", "entry": 1, "type": 1, "volume": 0.01, "price": 1.10360, "time": 1764003600, "profit": 3.60, "commission": 0.0, "swap": 0.0, "comment": "TP"},
        ]
        self.trader.state["position_meta"]["555"] = {"sl_pips": 20.0, "sl_price": 1.09800, "tp_price": 1.10360, "mae_r": -0.15, "mfe_r": 1.80, "rvol": 1.45, "setup": "M15:VOL_BREAKOUT_ORB"}
        with patch("mt5_cockpit_daemon.wine_bridge_get", return_value={"connected": True, "deals": sample_deals}):
            recs = eng.build_closed_journal_records(days=30)
        self.assertEqual(len(recs), 1)
        self.assertEqual(recs[0]["journalId"], "MT5-998877-555")
        self.assertAlmostEqual(recs[0]["pnlPips"], 36.0, places=1)
        self.assertAlmostEqual(recs[0]["pnlR"], 1.80, places=2)
        self.assertIn("MAE=-0.15R", recs[0]["notes"])

    def test_daily_loss_killswitch(self):
        today_str = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")
        self.trader.state["daily_anchor"] = {"date": today_str, "start_equity": 100.0}
        self.engine.account["equity"] = 94.0
        with patch("autonomous_trader.is_fx_trading_window_open", return_value=(True, "OK")):
            st = self.trader.evaluate_and_trade_once(force=True)
        self.assertTrue(any("Daily Loss Kill-Switch" in b for b in st["active_blocks"]))
        self.assertEqual(len(self.engine.orders), 0)

    def test_mt5_wine_bridge_multi_account_switch(self):
        import types, sys
        # Mock MetaTrader5 module cleanly inside Wine bridge to verify login switches when active login differs
        state = {"login": 111111, "server": "Demo-1"}
        mock_mt5 = types.ModuleType("MetaTrader5")
        mock_mt5.TIMEFRAME_M1 = 1; mock_mt5.TIMEFRAME_M5 = 5; mock_mt5.TIMEFRAME_M15 = 15
        mock_mt5.TIMEFRAME_M30 = 30; mock_mt5.TIMEFRAME_H1 = 16385; mock_mt5.TIMEFRAME_H4 = 16388
        mock_mt5.TIMEFRAME_D1 = 16408; mock_mt5.TIMEFRAME_W1 = 32769; mock_mt5.TIMEFRAME_MN1 = 49153
        mock_mt5.TRADE_RETCODE_DONE = 10009; mock_mt5.TRADE_RETCODE_PLACED = 10008; mock_mt5.TRADE_RETCODE_INVALID_FILL = 10030
        mock_mt5.terminal_info = lambda: types.SimpleNamespace(connected=True, trade_allowed=True, tradeapi_disabled=False)
        mock_mt5.account_info = lambda: types.SimpleNamespace(login=state["login"], server=state["server"], balance=500.0, equity=500.0)
        def _fake_login(login=0, password="", server=""):
            state["login"] = int(login); state["server"] = str(server)
            return True
        mock_mt5.login = _fake_login
        mock_mt5.initialize = lambda **kw: True
        mock_mt5.last_error = lambda: (1, "OK")
        with patch.dict(sys.modules, {"MetaTrader5": mock_mt5}):
            sys.modules.pop("mt5_wine_bridge", None)
            import mt5_wine_bridge as wb
            ok, _, acc = wb._ensure_connected_locked(login="999888", password="secret", server="Live-2")
            self.assertTrue(ok)
            self.assertEqual(acc.login, 999888)
            self.assertEqual(acc.server, "Live-2")

    def test_v74_dual_macro_d1_and_partial_tp1(self):
        from strategy_playbook import PAIR_PLAYBOOK, evaluate_bespoke_signal
        # 1. All 28 pairs in live playbook use zero-leakage D1 DUAL_MACRO_D1 MICRO_D1_135_TP1
        self.assertEqual(PAIR_PLAYBOOK["EURUSD"]["arch"], "DUAL_MACRO_D1")
        self.assertEqual(PAIR_PLAYBOOK["EURUSD"]["tf"], "D1")
        d1_bars = make_d1_bars(240, base=1.1000, step=-0.0004, oversold_end=True, move_step=0.0025)
        ind = compute_full_indicators(d1_bars)
        sig = evaluate_bespoke_signal("EURUSD", PAIR_PLAYBOOK["EURUSD"], ind, ind, macro_delta=0.5, carry_diff=0.0, chg_diff=0.0)
        self.assertIsNotNone(sig)
        self.assertEqual(sig["action"], "BUY")
        self.assertEqual(sig["tp1_r"], 0.90)
        self.assertEqual(sig["tp1_frac"], 0.50)

        # 2. Verify Partial TP1 triggers at >= +0.90R ONLY when volume >= 0.02L ($1,000+ / compounded), skipping 0.01L ($100)
        import mt5_cockpit_daemon as mcd
        eng = mcd.MT5CockpitEngine.__new__(mcd.MT5CockpitEngine)
        eng.use_wine_bridge = False
        eng.is_cloud_mode = False
        eng.managed_positions_state = {}
        eng.event_logs = []
        eng.autonomous_trader = self.trader
        partial_calls = []; mod_calls = []
        eng.close_partial_position = lambda t, fraction=0.5, reason="": partial_calls.append((t, fraction)) or {"success": True}
        eng._modify_position_sltp = lambda t, s, sl, tp: mod_calls.append((t, s, sl, tp)) or True
        eng.log_event = lambda msg: eng.event_logs.append(msg)

        self.trader.state["position_meta"]["88001"] = {
            "pair": "EURUSD", "direction": "BUY", "sl_pips": 40.0,
            "be_r": 0.78, "be_lock_r": 0.15, "trail_r": 1.15, "trail_dist_r": 0.35, "tp1_r": 0.90, "tp1_frac": 0.50,
        }
        self.trader.state["position_meta"]["88002"] = dict(self.trader.state["position_meta"]["88001"])

        # 0.01L ($100 account): NO partial close allowed, but BE locks +0.15R!
        eng._manage_open_position_risk(88001, {"ticket": 88001, "symbol": "EURUSD", "type": "BUY", "volume": 0.01, "open_price": 1.10000, "current_price": 1.10380, "sl": 1.09600, "tp": 1.10640, "pips_profit": 38.0})
        self.assertEqual(len(partial_calls), 0)
        self.assertEqual(len(mod_calls), 1)

        # 0.04L ($1,000 account): Banks 50% Partial TP1 at +0.95R >= 0.90R AND locks BE!
        eng._manage_open_position_risk(88002, {"ticket": 88002, "symbol": "EURUSD", "type": "BUY", "volume": 0.04, "open_price": 1.10000, "current_price": 1.10380, "sl": 1.09600, "tp": 1.10640, "pips_profit": 38.0})
        self.assertEqual(partial_calls, [(88002, 0.50)])
        self.assertTrue(eng.managed_positions_state[88002]["tp1_banked"])
        self.assertTrue(eng.managed_positions_state[88002]["be_set"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
