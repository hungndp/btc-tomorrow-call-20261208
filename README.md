# BTC $49,400 — 38.2% crash retrace into the FOMC decision

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/hungndp/btc-tomorrow-call-20261208/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/hungndp/btc-tomorrow-call-20261208/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

One sharp BTC call for tomorrow, Dec 9, 2026: direction, the single key catalyst, and an exact invalidation level. Entry for the [BTC Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) bounty on make.fun.

## The call

> Tomorrow, Dec 9, BTC pushes to $49,400, the 38.2% retrace of the $59,633→$43,042 crash, as the bounce holds the Dec 7 shelf at $46,403: OKX funding is -0.000013, so no crowded longs can unwind, and Deribit's Dec 11 book leans call-heavy, 18,654 vs 15,110 BTC. Dead below $46,400; the fade to $45,300 loses because it needs the bounce to surrender half its gain on the fully-priced FOMC hike.

391 chars, 2 sentences — inside the 1–400 gate.

## Flow grounding (v2)

Fetched live 2026-12-08 ~08:16–08:20 UTC. Per the Christmas-Day-BTC post-mortem lesson, one anchor must be FLOW — v1 had zero checkable flow figures; v2 fixes that.

- **OKX BTC-USDT-SWAP funding rate: −0.0000129 per 8h** (settled −0.0000136) — essentially zero, slightly negative: no crowded longs can unwind. Source: OKX public market data.
- **Deribit 11DEC26 options: call OI 18,654.3 BTC vs put OI 15,109.6 BTC** — the Dec 11 book leans call-heavy into Friday. Source: Deribit public options data.
- **OKX open interest: 33,894 BTC ($1.61B)** — a level only; no direction is claimed from it. Source: OKX public market data.

## Price grounding

Fetched live from CoinGecko, re-checked 2026-12-08 ~08:16–08:20 UTC: BTC **$47,552**, 24h change **−1.16%** (v1 build: $47,488 at 00:13 UTC). Daily closes: Dec 2 $59,633 → Dec 6 low $43,042 → Dec 7 $46,403 → Dec 8 $47,496.

- Anchor 1 — 38.2% retrace of the crash leg: $43,042 + 0.382 × $16,591 = **$49,380** → target **$49,400**.
- Anchor 2 — the bounce holds the Dec 7 daily-close shelf at **$46,403** (live price +2.5% above it; bounce +10.5%, +$4,510 off the low).
- Catalyst — the FOMC decision, Wed Dec 9, 2pm ET: a 25bp hike to 4.00–4.25% is fully priced (all 93 Reuters economists, ~95% futures), so no fresh seller arrives into the decision; the only surprise left is the dot plot.
- Retrace alternative priced — the fade to **$45,300** is half the bounce given back ($47,552 − 0.5 × $4,510 = $45,297); it loses because it needs the bounce to surrender half its gain on a hike the market already priced.
- Invalidation — a trade below **$46,400** loses the Dec 7 close shelf and the call is dead.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Deterministic, Node stdlib only, no network at runtime. Writes `entry.txt` and enforces the gate in code: char/byte count, exactly 2 sentences, called price, invalidation level, Dec 9 + BTC, FOMC catalyst, priced retrace alternative, and the two flow anchors (OKX funding, Deribit call/put OI).

Referral code: `ebjdb2tv`
