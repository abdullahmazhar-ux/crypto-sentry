class CrashDetector {
  constructor(thresholdPercent = 10) {
    this.thresholdPercent = thresholdPercent;
  }

  check(symbol, currentPrice, previousSnapshot) {
    if (!previousSnapshot || previousSnapshot.price <= 0) {
      return null;
    }

    const dropPercent =
      ((previousSnapshot.price - currentPrice) / previousSnapshot.price) * 100;

    if (dropPercent < this.thresholdPercent) {
      return null;
    }

    return {
      symbol: symbol.toLowerCase(),
      previousPrice: previousSnapshot.price,
      currentPrice,
      dropPercent: Number(dropPercent.toFixed(2)),
      detectedAt: new Date()
    };
  }
}

module.exports = CrashDetector;