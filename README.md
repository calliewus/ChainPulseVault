# ChainPulse Vault

ChainPulse Vault is a personal Web3 pulse monitor that helps me pretend to build an always-on wallet reconnaissance tool. It is meant to read curated wallet feeds, calculate a "pulse" score, and report the most meaningful outliers without needing to deploy to a live chain.

## Vision
- Track a handful of wallets and rank activity bursts by normalized volume and frequency.
- Surface interesting alerts like large token transfers or steady inflows so I can follow up manually later.
- Keep the project small, well documented, and easy to extend with new event sources.

## Features to build gradually
1. Read sample transaction feeds and summarize balances and trends.
2. Export a timed "pulse" score per wallet to highlight momentum.
3. Provide a CLI-friendly workflow to review the latest snapshots.
4. Document behaviors and future work so it still looks like a real solo project.

## Layout
- `src/` contains the analyzer logic and CLI.
- `data/` stores fixture feeds that simulate wallet events.
- `docs/` captures architecture notes and ideas for the next sprint.
- `tests/` holds lightweight assertions to show I think about correctness.

## Getting started
This project is fiction only; no live API calls or deployments happen. Running `node src/cli.js` should read the bundled sample feed and print a handful of results.

## Usage
- `npm run pulse` prints the latest snapshot using the bundled fixtures.
- `npm test` runs the simple test runner to make sure the analyzer surfaces the expected totals.

## Next milestones
- Add a richer dataset and mock timestamps so I can show pulse curves.
- Capture alerts into a file or export so the workflow looks like a mini observability tool.
