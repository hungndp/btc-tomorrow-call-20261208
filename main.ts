// BTC Tomorrow: Sharpest Price Call Wins — v3, 8 Dec 2026 (re-anchored on the fresh slide).
// Deterministic, Node stdlib only, no network at runtime.
// Writes the one call for tomorrow (9 Dec 2026) to entry.txt and enforces
// the sealed gate in code (1-400 chars, 2 sentences, catalyst + invalidation).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call. Target $47,500 is the OUTPUT of the arithmetic in the comment
// below, not a picked level:
//   Today's slide (CoinGecko 24h, fetched live 2026-12-08 16:12 UTC):
//   $48,213 (high) -> $46,319 (low) = $1,894. Live $46,355, 24h -3.19%.
//   61.8% retrace: 46,319 + 0.618 * 1,894 = $47,489 -> target $47,500.
//   (38.2% rung: 46,319 + 0.382 * 1,894 = $47,043 — the shallower rung;
//   61.8% is the committed bounce target after a -3.9% high-to-low slide.)
//   Anchor 1 — the ladder: 61.8% retrace of today's slide, $47,490.
//   Anchor 2 — FLOW, flipped since v2: OKX BTC-USDT-SWAP funding is now
//   +0.0000142/8h (settled +0.0000056), vs v2's -0.000013 — the shorts that
//   were PAID to stay short have covered; positioning is flat into FOMC.
//   Deribit 11DEC26 book still leans call-heavy into Friday:
//   call OI 18,663.4 BTC vs put OI 15,341.3 BTC (fetched live, same time).
//   Invalidation: a trade below $46,300 loses today's slide low ($46,319)
//   and kills the bounce.
//   Retrace alternative priced: the fade to $45,300 (the Dec 5 close shelf,
//   $45,365) is -2.3% from live; it loses because it needs a FRESH leg down
//   through today's low with positioning already flat (shorts covered) and
//   the FOMC hike fully priced (93/93 Reuters economists, ~95% futures:
//   25bp to 4.00-4.25%, decision Wed 9 Dec 2pm ET) — the sellers sold today.
//   Why NOT v2 ($49,400): live $46,355 is already BELOW v2's invalidation
//   $46,400 and below the Dec 7 shelf $46,403 — v2 is dead on its own terms,
//   and $49,400 now needs +6.6% in 24h. Why NOT the continuation (C3):
//   fading chases a slide that already printed -3.19% today; the crash-day
//   check says after a down day the winning cluster calls the bounce —
//   -3.19% is a down day, not a -17% crash, but the sellers have already
//   sold and the funding flip removed the fresh-seller fuel.
const CALL =
  "Tomorrow, Dec 9, BTC bounces to $47,500, the 61.8% retrace of today's $48,213\u2192$46,319 slide, as OKX funding flipped to +0.000014 and Deribit's Dec 11 book leans call-heavy into Friday, 18,663 vs 15,341 BTC. Dead below $46,300; the fade to $45,300 loses because it needs a fresh leg down through today's low with the FOMC hike already fully priced.";

const CALLED_PRICE = 47500;
const INVALIDATION_LEVEL = 46300;

function sentenceCount(text: string): number {
  return text.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0).length;
}

function dollarPrices(text: string): number[] {
  return [...text.matchAll(/\$([\d,]+)/g)].map((m) =>
    Number(m[1].replace(/,/g, "")),
  );
}

function checkGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only white space");
  }
  const bytes = Buffer.byteLength(text, "utf8");
  if (text.length < 1 || text.length > 400) {
    throw new Error(`gate: entry must be 1-400 chars, got ${text.length}`);
  }
  if (bytes > 400) {
    throw new Error(`gate: entry must be 1-400 chars, got ${bytes} bytes`);
  }
  if (sentenceCount(text) !== 2) {
    throw new Error(
      `gate: entry must be exactly 2 sentences, got ${sentenceCount(text)}`,
    );
  }
  const prices = dollarPrices(text);
  if (!prices.includes(CALLED_PRICE)) {
    throw new Error(
      `gate: called price $${CALLED_PRICE} missing from ${JSON.stringify(prices)}`,
    );
  }
  if (!prices.includes(INVALIDATION_LEVEL)) {
    throw new Error(
      `gate: invalidation $${INVALIDATION_LEVEL} missing from ${JSON.stringify(prices)}`,
    );
  }
  if (!/Dec 9/.test(text) || !/BTC/.test(text)) {
    throw new Error("gate: target day (Dec 9) / asset (BTC) missing");
  }
  if (!/FOMC/.test(text)) {
    throw new Error("gate: catalyst (FOMC) missing");
  }
  if (!/Dead below \$46,300/.test(text)) {
    throw new Error('gate: "Dead below $46,300" invalidation clause missing');
  }
  if (!/fade to \$45,300/.test(text)) {
    throw new Error("gate: priced retrace alternative ($45,300) missing");
  }
  if (!/61\.8% retrace/.test(text)) {
    throw new Error("gate: ladder anchor (61.8% retrace) missing");
  }
  // Slide figures must both appear: the rung is only checkable if the
  // high/low it retraces are in the text.
  if (!/\$48,213/.test(text) || !/\$46,319/.test(text)) {
    throw new Error("gate: slide high/low ($48,213/$46,319) missing");
  }
  // v3 flow anchors (one anchor must be FLOW, per the Christmas-BTC
  // post-mortem): OKX funding flip + Deribit Dec 11 call/put OI.
  if (!/OKX funding flipped to \+0\.000014/.test(text)) {
    throw new Error("gate: flow anchor (OKX funding flip) missing");
  }
  if (!/18,663 vs 15,341 BTC/.test(text)) {
    throw new Error("gate: flow anchor (Deribit call/put OI) missing");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  checkGate(CALL);
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, CALL, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== CALL) throw new Error("read-back mismatch");
  console.log(
    `wrote entry.txt: ${CALL.length} chars, ${Buffer.byteLength(CALL, "utf8")} bytes, ` +
      `${sentenceCount(CALL)} sentences, called price $${CALLED_PRICE}, invalidation $${INVALIDATION_LEVEL}`,
  );
}

main();
