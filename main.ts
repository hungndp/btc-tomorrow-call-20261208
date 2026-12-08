// BTC Tomorrow: Sharpest Price Call Wins — v1, 8 Dec 2026.
// Deterministic, Node stdlib only, no network at runtime.
// Writes the one call for tomorrow (9 Dec 2026) to entry.txt and enforces
// the sealed gate in code (1-400 chars, 2 sentences, catalyst + invalidation).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call. Target $49,400 is the OUTPUT of the arithmetic in the comment
// below, not a picked level:
//   Crash leg (CoinGecko daily): $59,633 (2 Dec) -> $43,042 (6 Dec) = $16,591.
//   38.2% retrace: 43,042 + 0.382 * 16,591 = $49,380 -> target $49,400.
//   Anchor 2: the bounce holds the 7 Dec daily-close shelf at $46,403
//   (live $47,488 at build, +2.3% above it, +10.3% / +$4,446 off the low).
//   Invalidation: a trade below $46,400 loses that shelf and kills the call.
//   Retrace alternative priced: the fade to $45,300 is half the bounce
//   given back (47,488 - 0.5 * 4,446 = $45,265); it loses because it needs
//   the bounce to surrender half its gain on an FOMC hike the market has
//   already priced (93/93 Reuters economists, ~95% futures: 25bp to
//   4.00-4.25%, decision Wed 9 Dec 2pm ET).
const CALL =
  "Tomorrow, Dec 9, BTC pushes to $49,400, the 38.2% retrace of the $59,633\u2192$43,042 crash ($49,380), as the bounce holds the Dec 7 close shelf at $46,403 and the fully-priced FOMC hike leaves no new seller into the 2pm ET decision. Dead below $46,400; the fade to $45,300 loses because it needs the bounce to surrender half its $4,446 gain on a hike the market already priced.";

const CALLED_PRICE = 49400;
const INVALIDATION_LEVEL = 46400;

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
  if (!/Dead below \$46,400/.test(text)) {
    throw new Error('gate: "Dead below $46,400" invalidation clause missing');
  }
  if (!/fade to \$45,300/.test(text)) {
    throw new Error("gate: priced retrace alternative ($45,300) missing");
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
