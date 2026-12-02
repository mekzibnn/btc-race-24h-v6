// btc-race-24h-20261201-1800 v6 — evolved dev schedule.
//
// Fresh evolutionary schedule (own evo, 8000 generations total: 3000 +
// 5000 resumed, pop 30, seeds A6-live / greedy-dip / wiggle
// local-extrema, mutations shift / resize / add-leg / remove-leg /
// splice / scale-in, scored by exact-integer Replay3 on the repaired
// schedule). Dev is a gate only — it never counts toward race ranking.
// Verified: Replay3 pnl 105.148767, maxDD 0.005415448, 50 trades,
// 0 rejected, fees 9.015538, win 1.0. Repair pass: 50 -> 50 events,
// 0 changes (already fully repaired: no over-cash buy, no sub-min
// event, no zero sell).

export const DEV_SCHEDULE: [number, 'buy' | 'sell', number | 'ALL'][] = [
  [80, 'buy', 21926000],
  [100, 'buy', 94142289],
  [101, 'buy', 18862790],
  [130, 'buy', 241306119],
  [131, 'buy', 211106674],
  [136, 'buy', 202291004],
  [149, 'buy', 210365124],
  [257, 'sell', 'ALL'],
  [270, 'buy', 323520409],
  [271, 'buy', 220652598],
  [272, 'buy', 271809781],
  [273, 'buy', 203061054],
  [318, 'sell', 'ALL'],
  [326, 'buy', 358912089],
  [330, 'buy', 311551247],
  [337, 'sell', 'ALL'],
  [364, 'buy', 411490888],
  [389, 'buy', 360109282],
  [470, 'buy', 226214312],
  [471, 'buy', 35549594],
  [515, 'sell', 'ALL'],
  [535, 'buy', 936821698],
  [538, 'buy', 112965102],
  [586, 'sell', 'ALL'],
  [621, 'buy', 128093052],
  [622, 'buy', 527532715],
  [623, 'buy', 398975296],
  [678, 'sell', 'ALL'],
  [760, 'buy', 703791630],
  [761, 'buy', 247828371],
  [762, 'buy', 106592096],
  [1029, 'sell', 'ALL'],
  [1200, 'buy', 439072922],
  [1200, 'buy', 1842662],
  [1201, 'buy', 7439640],
  [1205, 'sell', 'ALL'],
  [1210, 'buy', 492768371],
  [1211, 'buy', 486807854],
  [1212, 'buy', 83486156],
  [1212, 'buy', 13861460],
  [1233, 'sell', 'ALL'],
  [1237, 'buy', 968508821],
  [1238, 'buy', 111063511],
  [1249, 'sell', 'ALL'],
  [1276, 'buy', 921338292],
  [1277, 'buy', 16976427],
  [1277, 'buy', 157701107],
  [1316, 'sell', 'ALL'],
  [1358, 'buy', 628211312],
  [1393, 'sell', 'ALL'],
];
