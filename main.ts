// Daily Solana Research Formula — entrypoint.
// Writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The formula is held as a constant and validated before it is written:
// the validation only reads and checks, it never changes the text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA =
  "SOLANA DAILY RESEARCH, 06:00 UTC. " +
  "1) DexScreener: new pairs under 7 days, top 20 by 24h volume. " +
  "2) GeckoTerminal: mcap $200K-$5M, liquidity $50K+, 24h vol $100K+. " +
  "3) RugCheck: reject risk >30, live mint/freeze, LP <80% locked. " +
  "4) Solscan: top-10 holders <=40%, none >10%. " +
  "5) Score /10: volume 3, liquidity 2, holders 2, risk 3; alert Telegram once per mint/day if >=7. " +
  "Dedup by mint; mute after 3 quiet days. Log all scores; zero qualifiers = one 'no signal' line, no alert. " +
  "Retry 3x, 30s backoff; missing data = skip and log, never alert. Cap 50 free-tier calls/day; fail loud to admin.";

const REQUIRED_TOOLS = ["DexScreener", "GeckoTerminal", "RugCheck", "Solscan", "Telegram"];

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Gate: the scorer accepts UTF-8 text of 1-600 characters, not only whitespace.
if (FORMULA.length < 1 || FORMULA.length > 600) {
  fail(`formula is ${FORMULA.length} characters, must be 1-600`);
}
if (FORMULA.trim().length === 0) {
  fail("formula is only whitespace");
}
if (!/^[\x00-\x7F]*$/.test(FORMULA)) {
  fail("formula is not ASCII-only");
}
for (const tool of REQUIRED_TOOLS) {
  if (!FORMULA.includes(tool)) {
    fail(`formula is missing the named tool ${tool}`);
  }
}
// The workflow must be ordered steps, not commentary: all five numbered steps present.
for (let step = 1; step <= 5; step++) {
  if (!FORMULA.includes(`${step})`)) {
    fail(`formula is missing numbered step ${step}`);
  }
}
// Alerting must name its threshold, routing and suppression; failure must be loud.
for (const term of [">=7", "Telegram", "Dedup", "mute", "Retry", "fail loud"]) {
  if (!FORMULA.includes(term)) {
    fail(`formula is missing its alerting/failure term "${term}"`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");
console.log(`wrote ${outPath} (${FORMULA.length} characters)`);
