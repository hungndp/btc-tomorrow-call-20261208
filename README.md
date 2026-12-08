# BTC $49,400 — 38.2% crash retrace into the FOMC decision

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/hungndp/btc-tomorrow-call-20261208/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/hungndp/btc-tomorrow-call-20261208/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

One sharp BTC call for tomorrow, Dec 9, 2026: direction, the single key catalyst, and an exact invalidation level. Entry for the [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) bounty on make.fun.

## The call

> Tomorrow, Dec 9, BTC pushes to $49,400, the 38.2% retrace of the $59,633→$43,042 crash ($49,380), as the bounce holds the Dec 7 close shelf at $46,403 and the fully-priced FOMC hike leaves no new seller into the 2pm ET decision. Dead below $46,400; the fade to $45,300 loses because it needs the bounce to surrender half its $4,446 gain on a hike the market already priced.

373 chars, 2 sentences — inside the 1–400 gate.

## Price grounding

Fetched live from CoinGecko at build time, 2026-12-08 00:13 UTC: BTC **$47,488**, 24h change **+2.01%**. Daily closes: Dec 2 $59,633 → Dec 6 low $43,042 → Dec 7 $46,403 → Dec 8 $47,496.

- Anchor 1 — 38.2% retrace of the crash leg: $43,042 + 0.382 × $16,591 = **$49,380** → target **$49,400**.
- Anchor 2 — the bounce holds the Dec 7 daily-close shelf at **$46,403** (live price +2.3% above it; bounce +10.3%, +$4,446 off the low).
- Catalyst — the FOMC decision, Wed Dec 9, 2pm ET: a 25bp hike to 4.00–4.25% is fully priced (all 93 Reuters economists, ~95% futures), so no fresh seller arrives into the decision; the only surprise left is the dot plot.
- Retrace alternative priced — the fade to **$45,300** is half the bounce given back ($47,488 − 0.5 × $4,446 = $45,265); it loses because it needs the bounce to surrender half its gain on a hike the market already priced.
- Invalidation — a trade below **$46,400** loses the Dec 7 close shelf and the call is dead.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Deterministic, Node stdlib only, no network at runtime. Writes `entry.txt` and enforces the gate in code: char/byte count, exactly 2 sentences, called price, invalidation level, Dec 9 + BTC, FOMC catalyst, priced retrace alternative.

Referral code: `ebjdb2tv`
