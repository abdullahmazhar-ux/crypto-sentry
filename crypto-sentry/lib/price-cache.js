class PriceCache {
  constructor() {
    this.prices = new Map();
  }

  get(symbol) {
    return this.prices.get(symbol.toLowerCase());
  }

  getAll() {
    return Object.fromEntries(this.prices);
  }

  hasData() {
    return this.prices.size > 0;
  }

  size() {
    return this.prices.size;
  }

  set(symbol, price, timestamp = new Date()) {
    const normalizedSymbol = symbol.toLowerCase();
    const snapshot = { price, timestamp };

    this.prices.set(normalizedSymbol, snapshot);
    return snapshot;
  }
}

module.exports = PriceCache;