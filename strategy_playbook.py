#!/usr/bin/env python3
"""
Bespoke 28-Pair Session, Timeframe & 6-Pillar Macro Strategy Playbook
=====================================================================
Derived from 2,856+ strict In-Sample / Out-of-Sample historical tests across
M15, H1, H4, and D1 with real spreads, slippage, and news blackouts.
Used identically by BOTH the multi-year backtester and the live Railway auto-trader.
"""

import math
import datetime
from typing import Dict, List, Optional, Tuple

PAIRS_28 = [
    "EURUSD", "GBPUSD", "AUDUSD", "NZDUSD", "USDCAD", "USDCHF", "USDJPY",
    "EURGBP", "EURAUD", "EURNZD", "EURCAD", "EURCHF", "EURJPY",
    "GBPAUD", "GBPNZD", "GBPCAD", "GBPCHF", "GBPJPY",
    "AUDNZD", "AUDCAD", "AUDCHF", "AUDJPY",
    "NZDCAD", "NZDCHF", "NZDJPY",
    "CADCHF", "CADJPY", "CHFJPY",
]

CURRENCIES = ["USD", "EUR", "GBP", "AUD", "NZD", "CAD", "CHF", "JPY"]

TYPICAL_SPREAD_PIPS = {
    "EURUSD": 1.1, "USDJPY": 1.3, "GBPUSD": 1.4, "USDCHF": 1.5,
    "USDCAD": 1.6, "AUDUSD": 1.3, "NZDUSD": 1.7, "EURGBP": 1.5,
    "EURJPY": 1.8, "EURCHF": 1.8, "EURCAD": 2.2, "EURAUD": 2.3,
    "EURNZD": 2.8, "GBPJPY": 2.4, "GBPCHF": 2.5, "GBPCAD": 2.6,
    "GBPAUD": 2.8, "GBPNZD": 3.4, "AUDJPY": 1.9, "AUDCAD": 2.2,
    "AUDCHF": 2.3, "AUDNZD": 2.3, "NZDJPY": 2.4, "NZDCAD": 2.6,
    "NZDCHF": 2.5, "CADJPY": 2.1, "CADCHF": 2.2, "CHFJPY": 2.3,
}

TF_MINUTES = {"M15": 15, "H1": 60, "H4": 240, "D1": 1440}

MGMT_PROFILES: Dict[str, dict] = {
    "ADAPTIVE_BE095_TRAIL135": {"be_r": 0.95, "be_lock_r": 0.15, "trail_r": 1.35, "trail_dist_r": 0.45},
    "TIGHT_BE080_TRAIL115":    {"be_r": 0.80, "be_lock_r": 0.12, "trail_r": 1.15, "trail_dist_r": 0.40},
    "PURE_FIXED":              {"be_r": 99.0, "be_lock_r": 0.00, "trail_r": 99.0, "trail_dist_r": 0.50},
}

# Verified 28-Pair Volume-Enhanced MTF Specialization Playbook (IS 2024-03..2025-09 & OOS 2025-10..2026-11)
PAIR_PLAYBOOK: Dict[str, dict] = {
    "EURUSD": {"tf": "M15", "arch": "VOL_BREAKOUT_ORB",  "sess": "LONDON", "macro": "NONE",         "vol_gate": "NONE",       "mgmt": "TIGHT_BE080_TRAIL115",    "sl_m": 1.6, "tp_m": 3.0, "max_hold": 80, "desc": "M15 London Box Volume-Confirmed Breakout (VWAP+RVOL+BE@0.8R)"},
    "GBPUSD": {"tf": "M15", "arch": "VOL_BREAKOUT_ORB",  "sess": "LDN_NY", "macro": "SHOCK_GUARD",  "vol_gate": "NONE",       "mgmt": "TIGHT_BE080_TRAIL115",    "sl_m": 1.6, "tp_m": 3.0, "max_hold": 80, "desc": "M15 London/NY Box Volume Breakout + Shock Shield"},
    "AUDUSD": {"tf": "M15", "arch": "VOL_BREAKOUT_ORB",  "sess": "LDN_NY", "macro": "MACRO_FLOW",   "vol_gate": "NONE",       "mgmt": "PURE_FIXED",              "sl_m": 1.6, "tp_m": 3.0, "max_hold": 80, "desc": "M15 LDN/NY High-RVOL Breakout + Macro Flow"},
    "NZDUSD": {"tf": "H1",  "arch": "SESSION_ORB",       "sess": "LONDON", "macro": "SHOCK_GUARD",  "vol_gate": "OBV_VWAP",   "mgmt": "ADAPTIVE_BE095_TRAIL135", "sl_m": 1.6, "tp_m": 3.0, "max_hold": 56, "desc": "H1 London ORB + OBV/VWAP Slope + Adaptive Trail"},
    "USDCAD": {"tf": "M15", "arch": "EMA_PULLBACK",      "sess": "NY",     "macro": "SHOCK_GUARD",  "vol_gate": "RVOL_SURGE", "mgmt": "PURE_FIXED",              "sl_m": 1.6, "tp_m": 2.8, "max_hold": 80, "desc": "M15 NY Session EMA20 Pullback + RVOL Surge"},
    "USDCHF": {"tf": "H1",  "arch": "EXTREME_FADE",      "sess": "ALL",    "macro": "NONE",         "vol_gate": "ABSORB_VOL", "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.4, "max_hold": 50, "desc": "H1 RSI/Z20 Exhaustion + Volume Absorption Fade"},
    "USDJPY": {"tf": "M15", "arch": "VSA_STOP_HUNT",     "sess": "NY",     "macro": "SHOCK_GUARD",  "vol_gate": "NONE",       "mgmt": "TIGHT_BE080_TRAIL115",    "sl_m": 1.5, "tp_m": 2.6, "max_hold": 64, "desc": "M15 NY VSA Liquidity Sweep Absorption + Tight Trail"},
    "EURGBP": {"tf": "H1",  "arch": "CLIMAX_VWAP_REV",   "sess": "NY",     "macro": "MACRO_FLOW",   "vol_gate": "NONE",       "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.4, "max_hold": 44, "desc": "H1 NY Climax Volume Reversion to Session VWAP"},
    "EURAUD": {"tf": "M15", "arch": "LONDON_SWEEP_NY",   "sess": "NY",     "macro": "MACRO_FLOW",   "vol_gate": "ABSORB_VOL", "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.6, "max_hold": 64, "desc": "M15 NY Sweep of London Box + Volume Absorption"},
    "EURNZD": {"tf": "H1",  "arch": "VSA_STOP_HUNT",     "sess": "LONDON", "macro": "MACRO_STRICT", "vol_gate": "OBV_VWAP",   "mgmt": "PURE_FIXED",              "sl_m": 1.6, "tp_m": 2.9, "max_hold": 50, "desc": "H1 London VSA Stop-Hunt Reclaim + OBV Confirmation"},
    "EURCAD": {"tf": "H1",  "arch": "SESSION_ORB",       "sess": "LDN_NY", "macro": "MACRO_FLOW",   "vol_gate": "OBV_VWAP",   "mgmt": "ADAPTIVE_BE095_TRAIL135", "sl_m": 1.6, "tp_m": 3.0, "max_hold": 56, "desc": "H1 LDN/NY Session ORB + OBV/VWAP + Adaptive Trail"},
    "EURCHF": {"tf": "H4",  "arch": "ZSCORE_MEANREV",    "sess": "NY",     "macro": "MACRO_STRICT", "vol_gate": "ABSORB_VOL", "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.3, "max_hold": 32, "desc": "H4 NY Mean Reversion + Volume Absorption + Macro Strict"},
    "EURJPY": {"tf": "M15", "arch": "SESSION_ORB",       "sess": "LONDON", "macro": "SHOCK_GUARD",  "vol_gate": "RVOL_SURGE", "mgmt": "ADAPTIVE_BE095_TRAIL135", "sl_m": 1.6, "tp_m": 3.0, "max_hold": 80, "desc": "M15 London ORB + RVOL Surge + Adaptive Trail"},
    "GBPAUD": {"tf": "H4",  "arch": "EMA_PULLBACK",      "sess": "LONDON", "macro": "CARRY_MACRO",  "vol_gate": "RVOL_SURGE", "mgmt": "TIGHT_BE080_TRAIL115",    "sl_m": 1.6, "tp_m": 2.8, "max_hold": 40, "desc": "H4 London EMA Pullback + RVOL Surge + Carry Filter"},
    "GBPNZD": {"tf": "H1",  "arch": "EMA_PULLBACK",      "sess": "LONDON", "macro": "CARRY_MACRO",  "vol_gate": "OBV_VWAP",   "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.7, "max_hold": 56, "desc": "H1 London EMA Pullback + OBV/VWAP + Carry Alignment"},
    "GBPCAD": {"tf": "H1",  "arch": "EMA_PULLBACK",      "sess": "TOKYO",  "macro": "MACRO_STRICT", "vol_gate": "OBV_VWAP",   "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.7, "max_hold": 56, "desc": "H1 Tokyo EMA Pullback + OBV/VWAP + Macro Strict"},
    "GBPCHF": {"tf": "H1",  "arch": "EMA_PULLBACK",      "sess": "TOKYO",  "macro": "MACRO_STRICT", "vol_gate": "RVOL_SURGE", "mgmt": "PURE_FIXED",              "sl_m": 1.6, "tp_m": 2.8, "max_hold": 56, "desc": "H1 Tokyo EMA Pullback + RVOL Surge + Macro Strict"},
    "GBPJPY": {"tf": "H1",  "arch": "ZSCORE_MEANREV",    "sess": "LDN_NY", "macro": "MACRO_STRICT", "vol_gate": "ABSORB_VOL", "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.3, "max_hold": 44, "desc": "H1 LDN/NY Z-Score Fade + Absorption Volume + Macro"},
    "AUDNZD": {"tf": "H1",  "arch": "LONDON_SWEEP_NY",   "sess": "TOKYO",  "macro": "NONE",         "vol_gate": "OBV_VWAP",   "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.5, "max_hold": 48, "desc": "H1 Range Sweep Reclaim + OBV/VWAP Filter"},
    "AUDCAD": {"tf": "H1",  "arch": "EXTREME_FADE",      "sess": "LDN_NY", "macro": "NONE",         "vol_gate": "ABSORB_VOL", "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.4, "max_hold": 50, "desc": "H1 LDN/NY Exhaustion Fade + Absorption Volume"},
    "AUDCHF": {"tf": "H1",  "arch": "ZSCORE_MEANREV",    "sess": "TOKYO",  "macro": "NONE",         "vol_gate": "ABSORB_VOL", "mgmt": "ADAPTIVE_BE095_TRAIL135", "sl_m": 1.5, "tp_m": 2.3, "max_hold": 44, "desc": "H1 Tokyo Z-Score Reversion + Absorption Volume + Trail"},
    "AUDJPY": {"tf": "H1",  "arch": "EMA_PULLBACK",      "sess": "NY",     "macro": "SHOCK_GUARD",  "vol_gate": "OBV_VWAP",   "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.7, "max_hold": 56, "desc": "H1 NY EMA Pullback + OBV/VWAP + Shock Guard"},
    "NZDCAD": {"tf": "H4",  "arch": "ZSCORE_MEANREV",    "sess": "LONDON", "macro": "MACRO_STRICT", "vol_gate": "ABSORB_VOL", "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.3, "max_hold": 32, "desc": "H4 London Z-Score Reversion + Absorption + Macro"},
    "NZDCHF": {"tf": "H1",  "arch": "ZSCORE_MEANREV",    "sess": "NY",     "macro": "MACRO_STRICT", "vol_gate": "ABSORB_VOL", "mgmt": "TIGHT_BE080_TRAIL115",    "sl_m": 1.5, "tp_m": 2.3, "max_hold": 44, "desc": "H1 NY Z-Score Fade + Absorption + Tight BE/Trail"},
    "NZDJPY": {"tf": "H4",  "arch": "SESSION_ORB",       "sess": "LONDON", "macro": "CARRY_MACRO",  "vol_gate": "OBV_VWAP",   "mgmt": "ADAPTIVE_BE095_TRAIL135", "sl_m": 1.6, "tp_m": 3.0, "max_hold": 40, "desc": "H4 London Carry Breakout + OBV/VWAP + Adaptive Trail"},
    "CADCHF": {"tf": "H4",  "arch": "ZSCORE_MEANREV",    "sess": "LONDON", "macro": "SHOCK_GUARD",  "vol_gate": "ABSORB_VOL", "mgmt": "PURE_FIXED",              "sl_m": 1.5, "tp_m": 2.3, "max_hold": 32, "desc": "H4 London Z-Score Fade + Absorption Volume + Shock Guard"},
    "CADJPY": {"tf": "H4",  "arch": "ZSCORE_MEANREV",    "sess": "NY",     "macro": "NONE",         "vol_gate": "ABSORB_VOL", "mgmt": "ADAPTIVE_BE095_TRAIL135", "sl_m": 1.5, "tp_m": 2.3, "max_hold": 32, "desc": "H4 NY Z-Score Fade + Absorption Volume + Adaptive Trail"},
    "CHFJPY": {"tf": "H4",  "arch": "VWAP_PULLBACK_VOL", "sess": "ALL",    "macro": "MACRO_FLOW",   "vol_gate": "NONE",       "mgmt": "TIGHT_BE080_TRAIL115",    "sl_m": 1.5, "tp_m": 2.7, "max_hold": 36, "desc": "H4 Institutional VWAP Volume Pullback + Tight Trail"},
}


def pip_size(pair: str) -> float:
    return 0.01 if "JPY" in pair.upper() else 0.0001


def _parse_bar_dt(bar: dict) -> Optional[datetime.datetime]:
    raw = str(bar.get("time") or bar.get("date") or "").strip()
    if not raw:
        return None
    for fmt in ("%Y-%m-%d %H:%M", "%Y-%m-%dT%H:%M:%S", "%Y-%m-%d"):
        try:
            return datetime.datetime.strptime(raw[:19], fmt)
        except Exception:
            pass
    try:
        return datetime.datetime.fromisoformat(raw.replace("Z", "")[:19])
    except Exception:
        return None


def compute_full_indicators(bars: List[dict]) -> Optional[dict]:
    """Pure Python EMA20/50/200, ATR14, Wilder RSI14, Z20, ADX14 + Session Boxes."""
    if not bars or len(bars) < 55:
        return None
    n = len(bars)
    closes = [float(b["close"]) for b in bars]
    opens = [float(b["open"]) for b in bars]
    highs = [float(b["high"]) for b in bars]
    lows = [float(b["low"]) for b in bars]
    dts = [_parse_bar_dt(b) for b in bars]

    def ema_series(vals: List[float], period: int) -> List[float]:
        k = 2.0 / (period + 1.0)
        out = [vals[0]]
        for v in vals[1:]:
            out.append(v * k + out[-1] * (1.0 - k))
        return out

    ema20 = ema_series(closes, 20)
    ema50 = ema_series(closes, 50)
    ema200 = ema_series(closes, 200) if n >= 200 else ema_series(closes, min(n, 100))

    trs = [highs[0] - lows[0]]
    up_ms = [0.0]
    dn_ms = [0.0]
    for i in range(1, n):
        trs.append(max(highs[i] - lows[i], abs(highs[i] - closes[i - 1]), abs(lows[i] - closes[i - 1])))
        up = highs[i] - highs[i - 1]
        dn = lows[i - 1] - lows[i]
        up_ms.append(up if (up > dn and up > 0) else 0.0)
        dn_ms.append(dn if (dn > up and dn > 0) else 0.0)

    atr14 = [sum(trs[max(0, i - 13):i + 1]) / min(i + 1, 14) for i in range(n)]

    # Wilder RSI(14) & ADX(14)
    rsi14 = [50.0] * n
    adx14 = [20.0] * n
    alpha = 1.0 / 14.0
    if n >= 15:
        avg_g, avg_l = 0.0, 0.0
        atr_w, pdm_w, mdm_w = trs[0], 0.0, 0.0
        dx_series = [0.0] * n
        for i in range(1, n):
            chg = closes[i] - closes[i - 1]
            g = chg if chg > 0 else 0.0
            l = -chg if chg < 0 else 0.0
            avg_g = (1.0 - alpha) * avg_g + alpha * g
            avg_l = (1.0 - alpha) * avg_l + alpha * l
            rsi14[i] = 100.0 if avg_l <= 1e-12 and avg_g > 0 else (50.0 if avg_l <= 1e-12 else 100.0 - 100.0 / (1.0 + avg_g / avg_l))

            atr_w = (1.0 - alpha) * atr_w + alpha * trs[i]
            pdm_w = (1.0 - alpha) * pdm_w + alpha * up_ms[i]
            mdm_w = (1.0 - alpha) * mdm_w + alpha * dn_ms[i]
            pdi = 100.0 * pdm_w / max(atr_w, 1e-12)
            mdi = 100.0 * mdm_w / max(atr_w, 1e-12)
            dx_series[i] = 100.0 * abs(pdi - mdi) / max(pdi + mdi, 1e-12)

        adx_val = dx_series[1]
        for i in range(1, n):
            adx_val = (1.0 - alpha) * adx_val + alpha * dx_series[i]
            adx14[i] = adx_val

    # Sample std (ddof=1) Z20
    z20 = [0.0] * n
    for i in range(19, n):
        win = closes[i - 19:i + 1]
        mean = sum(win) / 20.0
        var = sum((x - mean) ** 2 for x in win) / 19.0
        std = math.sqrt(var)
        z20[i] = (closes[i] - ema20[i]) / std if std > 1e-12 else 0.0

    # Non-lookahead Session Boxes per UTC day up to each bar i
    asia_hi, asia_lo = [math.nan] * n, [math.nan] * n
    lon_hi, lon_lo = [math.nan] * n, [math.nan] * n
    day_asia = {}
    day_lon = {}
    for i, dt in enumerate(dts):
        if dt is None:
            continue
        day_k = dt.date()
        hr = dt.hour
        if 0 <= hr < 7:
            cur = day_asia.get(day_k)
            day_asia[day_k] = (highs[i], lows[i]) if cur is None else (max(cur[0], highs[i]), min(cur[1], lows[i]))
        elif 7 <= hr < 13:
            cur = day_lon.get(day_k)
            day_lon[day_k] = (highs[i], lows[i]) if cur is None else (max(cur[0], highs[i]), min(cur[1], lows[i]))
        if day_k in day_asia:
            asia_hi[i], asia_lo[i] = day_asia[day_k]
        if day_k in day_lon:
            lon_hi[i], lon_lo[i] = day_lon[day_k]

    # Institutional Volume Trading Pillars (Live MT5 tick_volume or Range-Activity Fallback)
    raw_vols = [float(b.get("volume", b.get("tick_volume", 0.0)) or 0.0) for b in bars]
    has_real_vol = sum(1 for v in raw_vols if v > 0.0) > (n * 0.45)
    vols = []
    for i in range(n):
        if has_real_vol and raw_vols[i] > 0:
            vols.append(raw_vols[i])
        elif has_real_vol and i > 0:
            vols.append(vols[-1])
        else:
            a_i = max(atr14[i], 1e-9)
            r_act = abs(highs[i] - lows[i]) / a_i
            c_act = abs(closes[i] - (closes[i - 1] if i > 0 else opens[i])) / a_i
            vols.append(max(0.2, min(5.0, 0.65 * r_act + 0.35 * c_act)) * 1000.0)

    rvol = [1.0] * n
    vdelta = [0.0] * n
    obv = [0.0] * n
    vwap = [closes[0]] * n
    vwap_z = [0.0] * n
    cpos_arr = [0.5] * n

    for i in range(n):
        w_start = max(0, i - 19)
        v_ma = sum(vols[w_start:i + 1]) / max(1, (i - w_start + 1))
        rv = min(6.0, max(0.1, vols[i] / max(v_ma, 1e-9)))
        rvol[i] = rv
        rng = highs[i] - lows[i]
        cpos = ((closes[i] - lows[i]) / rng) if rng > 1e-12 else 0.5
        clv = (((closes[i] - lows[i]) - (highs[i] - closes[i])) / rng) if rng > 1e-12 else 0.0
        cpos_arr[i] = cpos
        vdelta[i] = clv * rv
        if i == 0:
            obv[0] = vols[0]
        else:
            obv[i] = obv[i - 1] + (vols[i] if closes[i] > closes[i - 1] else (-vols[i] if closes[i] < closes[i - 1] else 0.0))

    obv_e5 = ema_series(obv, 5)
    obv_e15 = ema_series(obv, 15)
    obv_dir = [1 if obv_e5[i] > obv_e15[i] else -1 for i in range(n)]

    # Session-Anchored VWAP (reset UTC 00:00 on intraday series, 20-bar rolling on D1)
    is_intraday = (n > 20 and dts[1] is not None and dts[0] is not None and (dts[1] - dts[0]).total_seconds() < 80000)
    cur_day = None
    cum_pv = 0.0
    cum_v = 0.0
    for i in range(n):
        tp_i = (highs[i] + lows[i] + closes[i]) / 3.0
        if is_intraday and dts[i] is not None:
            dk = dts[i].date()
            if dk != cur_day:
                cur_day = dk
                cum_pv = 0.0
                cum_v = 0.0
            cum_pv += tp_i * vols[i]
            cum_v += vols[i]
            vwap[i] = cum_pv / max(cum_v, 1e-9)
        else:
            ws = max(0, i - 19)
            r_pv = sum(((highs[k] + lows[k] + closes[k]) / 3.0) * vols[k] for k in range(ws, i + 1))
            r_v = sum(vols[ws:i + 1])
            vwap[i] = r_pv / max(r_v, 1e-9)
        vwap_z[i] = (closes[i] - vwap[i]) / atr14[i] if atr14[i] > 1e-12 else 0.0

    return {
        "bars": bars, "dts": dts,
        "opens": opens, "highs": highs, "lows": lows, "closes": closes, "volumes": vols,
        "ema20": ema20, "ema50": ema50, "ema200": ema200,
        "atr14": atr14, "rsi14": rsi14, "adx14": adx14, "z20": z20,
        "rvol": rvol, "vdelta": vdelta, "obv_dir": obv_dir, "vwap": vwap, "vwap_z": vwap_z, "cpos": cpos_arr,
        "asia_hi": asia_hi, "asia_lo": asia_lo,
        "lon_hi": lon_hi, "lon_lo": lon_lo,
    }


def session_hours_bounds(sess: str) -> Tuple[int, int]:
    if sess == "TOKYO": return 0, 6
    if sess == "LONDON": return 7, 12
    if sess == "NY": return 12, 18
    if sess == "LDN_NY": return 7, 17
    return 1, 20


def evaluate_bespoke_signal(
    pair: str,
    cfg: dict,
    ind: dict,
    d1_ind: Optional[dict],
    macro_delta: float,
    carry_diff: float,
    chg_diff: float,
    bar_idx: Optional[int] = None,
    post_news_bias: int = 0,
) -> Optional[dict]:
    """
    Evaluates the exact per-pair specialization on completed bar `bar_idx` (default `-2`).
    Incorporates session clock filtering, 6-pillar macro alignment, carry differential,
    policy rate shock protection, and PDH/PDL / Asian / London liquidity levels.
    """
    bars = ind["bars"]
    n = len(bars)
    i = bar_idx if bar_idx is not None else n - 2
    if i < 20 or i >= n:
        return None

    dt = ind["dts"][i]
    if dt is None:
        return None

    sess = cfg["sess"]
    s_lo, s_hi = session_hours_bounds(sess)
    if cfg["tf"] != "D1" and not (s_lo <= dt.hour <= s_hi):
        return None

    c = ind["closes"][i]
    o = ind["opens"][i]
    hi = ind["highs"][i]
    lo = ind["lows"][i]
    pc = ind["closes"][i - 1]
    ph = ind["highs"][i - 1]
    pl = ind["lows"][i - 1]
    e20 = ind["ema20"][i]
    e50 = ind["ema50"][i]
    e200 = ind["ema200"][i]
    atr = ind["atr14"][i]
    rsi = ind["rsi14"][i]
    prsi = ind["rsi14"][i - 1]
    adx = ind["adx14"][i]
    z = ind["z20"][i]
    pz = ind["z20"][i - 1]
    spot = ind["closes"][-1]

    if atr <= 0:
        return None

    # Daily Higher-Timeframe Context (closed bar [-2] of D1)
    d1_tr = 0
    pdh, pdl = math.nan, math.nan
    if d1_ind and len(d1_ind["closes"]) >= 3:
        di = len(d1_ind["closes"]) - 2
        pdh = d1_ind["highs"][di]
        pdl = d1_ind["lows"][di]
        if d1_ind["ema20"][di] > d1_ind["ema50"][di] and d1_ind["closes"][di] > d1_ind["ema200"][di]:
            d1_tr = 1
        elif d1_ind["ema20"][di] < d1_ind["ema50"][di] and d1_ind["closes"][di] < d1_ind["ema200"][di]:
            d1_tr = -1

    # Macro Gate per Specialization
    macro_mode = cfg["macro"]
    allow_buy = True
    allow_sell = True
    if macro_mode == "MACRO_STRICT":
        allow_buy = (macro_delta >= 1.2 or d1_tr > 0) and chg_diff >= -0.5
        allow_sell = (macro_delta <= -1.2 or d1_tr < 0) and chg_diff <= 0.5
    elif macro_mode == "MACRO_FLOW":
        allow_buy = macro_delta >= 1.0
        allow_sell = macro_delta <= -1.0
    elif macro_mode == "SHOCK_GUARD":
        allow_buy = (chg_diff > -1.0) and (macro_delta > -3.0)
        allow_sell = (chg_diff < 1.0) and (macro_delta < 3.0)
    elif macro_mode == "CARRY_MACRO":
        allow_buy = (carry_diff >= 1.0 and macro_delta >= 1.0) or macro_delta >= 2.0
        allow_sell = (carry_diff <= -1.0 and macro_delta <= -1.0) or macro_delta <= -2.0

    # Block trading directly against a sharp >1.5 sigma actual macro release surprise
    if post_news_bias == 1:
        allow_sell = False
    elif post_news_bias == -1:
        allow_buy = False

    arch = cfg["arch"]
    action = None

    if arch == "ASIAN_SWEEP_LDN":
        ah, al = ind["asia_hi"][i], ind["asia_lo"][i]
        if not math.isnan(ah) and not math.isnan(al):
            if allow_buy and lo < al and c > al and c > o: action = "BUY"
            elif allow_sell and hi > ah and c < ah and c < o: action = "SELL"

    elif arch == "LONDON_SWEEP_NY":
        lh, ll = ind["lon_hi"][i], ind["lon_lo"][i]
        if not math.isnan(lh) and not math.isnan(ll):
            if allow_buy and lo < ll and c > ll and c > o: action = "BUY"
            elif allow_sell and hi > lh and c < lh and c < o: action = "SELL"

    elif arch == "SESSION_ORB":
        bh = ind["asia_hi"][i] if dt.hour < 13 else ind["lon_hi"][i]
        bl = ind["asia_lo"][i] if dt.hour < 13 else ind["lon_lo"][i]
        if not math.isnan(bh) and not math.isnan(bl):
            if allow_buy and c > bh and pc <= bh and c > e50 and adx >= 18.0: action = "BUY"
            elif allow_sell and c < bl and pc >= bl and c < e50 and adx >= 18.0: action = "SELL"

    elif arch == "PDH_PDL_SWEEP":
        if not math.isnan(pdh) and not math.isnan(pdl):
            if allow_buy and lo < pdl and c > pdl and c > o: action = "BUY"
            elif allow_sell and hi > pdh and c < pdh and c < o: action = "SELL"

    elif arch == "EMA_PULLBACK":
        if allow_buy and e20 > e50 and c > e200 and lo <= e20 and c > o and c > pc and rsi <= 55.0 and rsi > prsi: action = "BUY"
        elif allow_sell and e20 < e50 and c < e200 and hi >= e20 and c < o and c < pc and rsi >= 45.0 and rsi < prsi: action = "SELL"

    elif arch == "EXTREME_FADE":
        if allow_buy and rsi <= 31.0 and z <= -1.6 and (e50 - c) >= 1.1 * atr and c > o and c > pc: action = "BUY"
        elif allow_sell and rsi >= 69.0 and z >= 1.6 and (c - e50) >= 1.1 * atr and c < o and c < pc: action = "SELL"

    elif arch == "ZSCORE_MEANREV":
        if allow_buy and adx <= 27.0 and pz <= -1.7 and z > pz and c > o: action = "BUY"
        elif allow_sell and adx <= 27.0 and pz >= 1.7 and z < pz and c < o: action = "SELL"

    elif arch == "MOMENTUM_ENGULF":
        rng = max(hi - lo, 1e-9)
        cpos = (c - lo) / rng
        if allow_buy and e20 > e50 and c > e200 and c > ph and cpos >= 0.68 and (c - o) >= 0.55 * atr and rsi <= 66.0: action = "BUY"
        elif allow_sell and e20 < e50 and c < e200 and c < pl and cpos <= 0.32 and (o - c) >= 0.55 * atr and rsi >= 34.0: action = "SELL"

    elif arch == "DUAL_MACRO_D1":
        if rsi <= 30.0 and c > o and (e50 - c) > 1.4 * atr and chg_diff > -1.0 and macro_delta > -3.0:
            action = "BUY"
        elif rsi >= 70.0 and c < o and (c - e50) > 1.4 * atr and chg_diff < 1.0 and macro_delta < 3.0:
            action = "SELL"
        elif (carry_diff >= 1.25 and macro_delta >= 1.5 and chg_diff >= -0.25) and c > e200 and z <= -0.75 and rsi <= 48.0 and c > o and c > pc and rsi > prsi:
            action = "BUY"
        elif (carry_diff <= -1.25 and macro_delta <= -1.5 and chg_diff <= 0.25) and c < e200 and z >= 0.75 and rsi >= 52.0 and c < o and c < pc and rsi < prsi:
            action = "SELL"

    elif arch == "VWAP_PULLBACK_VOL":
        rv_i = ind["rvol"][i]; vd_i = ind["vdelta"][i]; ob_i = ind["obv_dir"][i]; vw_i = ind["vwap"][i]
        if allow_buy and e20 > e50 and c > e200 and lo <= max(vw_i, e20) and c > o and rv_i >= 1.05 and vd_i >= 0.15 and ob_i >= 0 and rsi <= 58.0: action = "BUY"
        elif allow_sell and e20 < e50 and c < e200 and hi >= min(vw_i, e20) and c < o and rv_i >= 1.05 and vd_i <= -0.15 and ob_i <= 0 and rsi >= 42.0: action = "SELL"

    elif arch == "VSA_STOP_HUNT":
        rv_i = ind["rvol"][i]; cpos = ind["cpos"][i]
        ah, al = ind["asia_hi"][i], ind["asia_lo"][i]
        lh, ll = ind["lon_hi"][i], ind["lon_lo"][i]
        bh = lh if (dt.hour >= 13 and not math.isnan(lh)) else (ah if not math.isnan(ah) else pdh)
        bl = ll if (dt.hour >= 13 and not math.isnan(ll)) else (al if not math.isnan(al) else pdl)
        if not math.isnan(bh) and not math.isnan(bl):
            if allow_buy and lo < bl and c > bl and cpos >= 0.58 and rv_i >= 1.05: action = "BUY"
            elif allow_sell and hi > bh and c < bh and cpos <= 0.42 and rv_i >= 1.05: action = "SELL"

    elif arch == "VOL_BREAKOUT_ORB":
        rv_i = ind["rvol"][i]; vd_i = ind["vdelta"][i]; vw_i = ind["vwap"][i]
        bh = ind["asia_hi"][i] if dt.hour < 13 else ind["lon_hi"][i]
        bl = ind["asia_lo"][i] if dt.hour < 13 else ind["lon_lo"][i]
        if not math.isnan(bh) and not math.isnan(bl):
            if allow_buy and c > bh and pc <= bh and c > vw_i and rv_i >= 1.15 and vd_i >= 0.25 and adx >= 16.0: action = "BUY"
            elif allow_sell and c < bl and pc >= bl and c < vw_i and rv_i >= 1.15 and vd_i <= -0.25 and adx >= 16.0: action = "SELL"

    elif arch == "CLIMAX_VWAP_REV":
        rv_i = ind["rvol"][i]; vz_i = ind["vwap_z"][i]; cpos = ind["cpos"][i]
        if allow_buy and vz_i <= -1.25 and rsi <= 34.0 and c > o and rv_i >= 1.15 and cpos >= 0.55: action = "BUY"
        elif allow_sell and vz_i >= 1.25 and rsi >= 66.0 and c < o and rv_i >= 1.15 and cpos <= 0.45: action = "SELL"

    # Institutional Volume Confirmation Filter Gate
    vol_gate = cfg.get("vol_gate", "NONE")
    rv_i = ind["rvol"][i]; vd_i = ind["vdelta"][i]; ob_i = ind["obv_dir"][i]; vz_i = ind["vwap_z"][i]; cpos = ind["cpos"][i]
    if action and vol_gate != "NONE":
        if vol_gate == "RVOL_SURGE":
            if rv_i < 1.10 or (action == "BUY" and vd_i < 0.05) or (action == "SELL" and vd_i > -0.05):
                action = None
        elif vol_gate in ("ABSORB_VOL", "ABSORB_OR_SURGE"):
            if not (rv_i >= 1.05 and ((action == "BUY" and cpos >= 0.52) or (action == "SELL" and cpos <= 0.48))):
                action = None
        elif vol_gate == "OBV_VWAP":
            if (action == "BUY" and (ob_i < 0 or vz_i > 2.4)) or (action == "SELL" and (ob_i > 0 or vz_i < -2.4)):
                action = None

    if not action:
        return None

    # Anti-Chase Guard: reject if live spot already extended > 0.60 ATR past completed signal bar close
    drift = (spot - c) if action == "BUY" else (c - spot)
    if bar_idx is None and drift > 0.60 * atr:
        return None

    mgmt_key = cfg.get("mgmt", "ADAPTIVE_BE095_TRAIL135")
    mgmt_cfg = MGMT_PROFILES.get(mgmt_key, MGMT_PROFILES["ADAPTIVE_BE095_TRAIL135"])
    news_bonus = 0.6 if ((post_news_bias == 1 and action == "BUY") or (post_news_bias == -1 and action == "SELL")) else 0.0
    vol_bonus = min(0.6, max(0.0, (rv_i - 1.0) * 0.4))
    conviction = 2.0 + abs(macro_delta) * 0.35 + abs(carry_diff) * 0.15 + news_bonus + vol_bonus

    return {
        "pair": pair,
        "action": action,
        "tf": cfg["tf"],
        "arch": arch,
        "sess": sess,
        "vol_gate": vol_gate,
        "mgmt": mgmt_key,
        **mgmt_cfg,
        "setup": f"{cfg['tf']}:{arch}({sess})",
        "conviction": round(conviction, 3),
        "bar_key": str(bars[i].get("time") or bars[i].get("date") or dt.strftime("%Y-%m-%d %H:%M")),
        "atr14": atr,
        "sl_m": cfg["sl_m"],
        "tp_m": cfg["tp_m"],
        "max_hold_bars": cfg["max_hold"],
        "delta": round(macro_delta, 2),
        "carry": round(carry_diff, 2),
        "rsi14": round(rsi, 1),
        "z20": round(z, 2),
        "rvol": round(rv_i, 2),
        "vwap_z": round(vz_i, 2),
        "vdelta": round(vd_i, 2),
        "obv_dir": int(ob_i),
    }
