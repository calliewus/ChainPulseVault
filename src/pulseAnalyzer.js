function summarizeTransactions(transactions) {
  const tokenTotals = {};
  let totalIn = 0;
  let totalOut = 0;
  let lastTimestamp = null;

  for (const tx of transactions) {
    const { token, amount, type, timestamp } = tx;
    tokenTotals[token] = (tokenTotals[token] || 0) + amount;
    totalIn += type === 'in' ? amount : 0;
    totalOut += type === 'out' ? amount : 0;
    if (!lastTimestamp || new Date(timestamp) > new Date(lastTimestamp)) {
      lastTimestamp = timestamp;
    }
  }

  return {
    transactionCount: transactions.length,
    totalIn,
    totalOut,
    tokenTotals,
    lastTimestamp
  };
}

function computePulseScore(summary) {
  const momentum = summary.totalIn - summary.totalOut;
  const basePulse = momentum / (summary.transactionCount + 1);
  const activityBoost = Math.min(summary.transactionCount, 4);
  return Math.round(Math.max(0, basePulse * (1 + activityBoost / 4)) * 100);
}

function buildPulseSnapshot(walletRecord) {
  const summary = summarizeTransactions(walletRecord.transactions);
  const pulseScore = computePulseScore(summary);
  const signals = [];

  if (summary.totalIn > summary.totalOut * 1.5) {
    signals.push('Fresh inflow streak');
  }
  if (summary.transactionCount >= 4) {
    signals.push('Steady volume pulse');
  }
  if (summary.tokenTotals['ETH'] && summary.tokenTotals['ETH'] > 0.8) {
    signals.push('ETH-heavy action');
  }

  return {
    wallet: walletRecord.wallet,
    pulseScore,
    summary,
    signals
  };
}

function analyzeFeed(feed) {
  return feed.map(buildPulseSnapshot).sort((a, b) => b.pulseScore - a.pulseScore);
}

function topTokens(summary) {
  const entries = Object.entries(summary.tokenTotals).sort(([, a], [, b]) => b - a);
  return entries.slice(0, 3).map(([token, amount]) => ({ token, amount }));
}

module.exports = {
  summarizeTransactions,
  computePulseScore,
  buildPulseSnapshot,
  analyzeFeed,
  topTokens
};
