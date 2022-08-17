# Architecture Notes

The CLI is a thin layer around the analysis utilities in `src/pulseAnalyzer.js`. Sample transaction feeds live under `data/` so I can tweak the tone of the wallet story without needing API keys.

## Flow
1. `src/cli.js` loads the fixture feed.
2. It calls `analyzeFeed`, which in turn summarizes each wallet using `summarizeTransactions`, computes a pulse score, and lists matching signals.
3. The CLI prints the snapshot along with the top tokens and keeps the experience repeatable for future demos.

## Why it feels real
- The analysis module tracks individual tokens, keeps timestamps, and converts raw counts into a normalized pulse score.
- The CLI highlights signals so it looks like a real monitoring flow with meaningful output.
