const feed = require('../data/sample-transactions.json');
const { analyzeFeed, summarizeTransactions } = require('../src/pulseAnalyzer');

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function runChecks() {
  const firstWallet = feed[0];
  const summary = summarizeTransactions(firstWallet.transactions);
  assert(summary.transactionCount === firstWallet.transactions.length, 'Summary should count every tx');
  assert(summary.totalIn > 0, 'Expect at least one incoming transfer in sample');

  const snapshots = analyzeFeed(feed);
  assert(snapshots.length === feed.length, 'Each wallet should yield a snapshot');
  console.log('Test runner: pulse analyzer data checks pass.');
}

runChecks();
