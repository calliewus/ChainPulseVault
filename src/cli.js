const fs = require('fs');
const path = require('path');
const { analyzeFeed, topTokens } = require('./pulseAnalyzer');

function loadSampleFeed() {
  const feedPath = path.join(__dirname, '../data/sample-transactions.json');
  const payload = fs.readFileSync(feedPath, 'utf8');
  return JSON.parse(payload);
}

function formatSnapshot(snapshot) {
  const { wallet, pulseScore, summary, signals } = snapshot;
  const { transactionCount, totalIn, totalOut, lastTimestamp } = summary;
  const trendingTokens = topTokens(summary)
    .map((token) => `${token.token}: ${token.amount}`)
    .join(', ');

  return [
    `Wallet: ${wallet}`,
    `  Pulse score: ${pulseScore}`,
    `  Tx count: ${transactionCount}`,
    `  Inflow / Outflow: ${totalIn} / ${totalOut}`,
    `  Last synced: ${lastTimestamp}`,
    `  Trending tokens: ${trendingTokens || 'none'}`,
    `  Signals: ${signals.join(', ') || 'quiet'}`
  ].join('\n');
}

function main() {
  const feed = loadSampleFeed();
  const snapshots = analyzeFeed(feed);

  console.log('=== ChainPulse Vault Snapshot ===');
  snapshots.forEach((snapshot) => {
    console.log(formatSnapshot(snapshot));
    console.log('------------------------');
  });
}

if (require.main === module) {
  main();
}

module.exports = { main };
