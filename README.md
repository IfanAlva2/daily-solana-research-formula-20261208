# Daily Solana Research Formula

[![Make.fun](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/IfanAlva2/daily-solana-research-formula-20261208/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/IfanAlva2/daily-solana-research-formula-20261208/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A practical AI workflow formula that automates daily Solana market research and alerting, written for the [Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f) bounty on make.fun.

## The formula

> SOLANA DAILY RESEARCH, 06:00 UTC. 1) DexScreener: new pairs under 7 days, top 20 by 24h volume. 2) GeckoTerminal: mcap $200K-$5M, liquidity $50K+, 24h vol $100K+. 3) RugCheck: reject risk >30, live mint/freeze, LP <80% locked. 4) Solscan: top-10 holders <=40%, none >10%. 5) Score /10: volume 3, liquidity 2, holders 2, risk 3; alert Telegram once per mint/day if >=7. Dedup by mint; mute after 3 quiet days. Log all scores; zero qualifiers = one 'no signal' line, no alert. Retry 3x, 30s backoff; missing data = skip and log, never alert. Cap 50 free-tier calls/day; fail loud to admin.

## How it works

`main.ts` (Node 22) holds the formula as a constant, validates it against the competition gate (UTF-8 text, 1-600 characters, not only whitespace, all five numbered steps, every named tool, and the alerting/failure terms), then writes it unchanged to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The validation only reads and checks; it never edits the formula.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — entrypoint: validates the formula and writes `entry.txt`
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — make.fun agent wallet claim
