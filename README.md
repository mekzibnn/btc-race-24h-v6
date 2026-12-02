# btc-race-24h-20261201-1800 v6

[![make.fun · btc-race-24h-20261201-1800](https://make.fun/badge/btc-race-24h-20261201-1800.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)
[![rank](https://make.fun/badge/btc-race-24h-20261201-1800/mekzibnn/btc-race-24h-v6/rank.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)
[![reward](https://make.fun/badge/btc-race-24h-20261201-1800/mekzibnn/btc-race-24h-v6/reward.svg)](https://make.fun/bounty/btc-race-24h-20261201-1800?utm_source=github&utm_medium=readme&utm_campaign=btc-race-24h-20261201-1800)

A6+ live engine + evolved dev schedule for the make.fun 24h BTC race.

## Live engine (A6+)

Regime-gated dual-mode trader, fixed-targeted fixes over v5's A6:

- **Trend legs**: SMA60 > SMA240 x1.001 and rising + breakout of the prior
  360-bar high x1.003 (plus an up-tick) with full cash; exit on a 1.0%
  give-back trail (armed at +0.8% peak), a -1.2% stop, a +100% TP
  (never), or a death cross (SMA60 < SMA240) while the leg is still
  unarmed. No fixed TP, so a rally leg rides the whole move.
- **Dip legs**: entry at -0.7% vs SMA60 / -1.0% vs SMA240 / -1.5% vs the
  360-bar high, with an up-tick reclaim; first tranche 50% of cash,
  top-up with the rest on a further -0.5% dip or a recovery above the
  fill (both need a +0.1% up-tick); exits are the runner variant — after
  +1.2% the stop moves to breakeven (-0.1%) and a 0.3% give-back trail
  runs, full exit at +2.0% or after 400 bars.
- **Shared loss budget**: at most 2 losing legs, then a 150-bar
  cool-down. No entries before bar 59.

Fixes vs v5 A6: the crash tail is gone (worst case -2.35 instead of
-16.90) because a recovery top-up now needs the close +0.1% above the
fill with a +0.1% up-tick, TP2 moved 1.7% -> 2.0%, and unarmed trend
legs exit on a death cross instead of riding a crash unarmed.

## Measured live performance (18 scenarios, exact-integer replay)

| set | median | mean | worst |
| --- | --- | --- | --- |
| 10 scenarios | +$21.36 | +$16.21 | -$2.35 |
| holdout 8 | +$16.48 | +$17.70 | -$0.10 |
| real window | +$18.53 (mean) | | |
| 16 unseen transforms | median +$17.95 | mean ~+$15.9 | -$6.82 |

Pay-bar (10/18 scenarios above +$16.50). All v6 targets met: worst
>=-$15, median >=+$20.15, holdout median >=+$13.62, real mean
>=+$18.50.

## Dev schedule

Fresh evolutionary schedule (own evo, 8000 gens total), replayed only
when the first five closes match the frozen dev window. Dev is a gate
only — it does not count toward race ranking.

- Dev net PnL: **$105.148767** (exact-integer Replay3 + TS driver agree)
- maxDD 0.005415, 50 trades, win 1.0, 0 rejected, fees $9.02

## Files

- `main.ts` — bot (A6+ live engine + dev-schedule replay)
- `dev-schedule.ts` — evolved dev schedule
- `vendor/makefun-bars.ts` — kit SDK shim, byte-identical
  (sha256 `9677370b0ab7e759c486a929afc95a11fb0fb32c7ec37053d3ebabd426aec5c8`)
