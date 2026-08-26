require("tsx/cjs");

const express = require("express");
const CrashDetector = require("./lib/crash-detector");
const PriceCache = require("./lib/price-cache");
const { prisma } = require("./lib/prisma.ts");

const app = express();
const PORT = 3001;
const POLL_INTERVAL_MS = 30_000;
const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 2_000;
const CRASH_THRESHOLD_PERCENT = 10;
const ALERT_USER_ID = process.env.ALERT_USER_ID;
const COINGECKO_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd";
const priceCache = new PriceCache();
const crashDetector = new CrashDetector(CRASH_THRESHOLD_PERCENT);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Crypto Sentry surveillance engine is running" });
});

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    status: "running",
    service: "crypto-sentry-surveillance",
    cacheHasData: priceCache.hasData(),
    cachedSymbols: priceCache.size(),
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime())
  });
});

app.get("/cache", (req, res) => {
  res.json({
    symbols: priceCache.getAll(),
    count: priceCache.size()
  });
});

async function fetchCoinGeckoPrices() {
  let lastError;

  for (let attempt = 1; attempt <= MAX_RETRIES + 1; attempt += 1) {
    try {
      const response = await fetch(COINGECKO_URL);

      if (!response.ok) {
        throw new Error(`CoinGecko returned HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      lastError = error;

      if (attempt <= MAX_RETRIES) {
        const delay = RETRY_DELAY_MS * attempt;

        console.warn(
          `[monitor] CoinGecko request failed on attempt ${attempt}. ` +
            `Retrying in ${delay}ms: ${error.message}`
        );

        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw new Error(
    `CoinGecko request failed after ${MAX_RETRIES + 1} attempts: ${lastError.message}`
  );
}

async function pollCoinGecko() {
  console.log(`[monitor] Poll cycle started: ${new Date().toISOString()}`);

  try {
    const prices = await fetchCoinGeckoPrices();
    const bitcoinPrice = prices.bitcoin?.usd;

    if (typeof bitcoinPrice !== "number") {
      throw new Error("CoinGecko response did not contain a Bitcoin USD price");
    }

    const previousSnapshot = priceCache.get("bitcoin");
    const alert = crashDetector.check("bitcoin", bitcoinPrice, previousSnapshot);

    if (alert) {
      console.warn(
        `[alert] ${alert.symbol} dropped ${alert.dropPercent}% ` +
          `from $${alert.previousPrice} to $${alert.currentPrice}`
      );
      await persistAlert(alert);
    }

    priceCache.set("bitcoin", bitcoinPrice);

    console.log(`[monitor] Bitcoin price: $${bitcoinPrice}`);
  } catch (error) {
    console.error(`[monitor] Poll failed: ${error.message}`);
  }
}

async function persistAlert(alert) {
  if (!ALERT_USER_ID) {
    throw new Error("ALERT_USER_ID is not configured");
  }

  const savedAlert = await prisma.cryptoAlert.create({
    data: {
      userId: ALERT_USER_ID,
      symbol: alert.symbol,
      price: alert.currentPrice,
      condition: `price drop exceeded ${CRASH_THRESHOLD_PERCENT}%`
    }
  });

  console.log(`[alert] Persisted alert ${savedAlert.id}`);
}

app.post("/debug/drop", async (req, res) => {
  const { symbol = "bitcoin", baseline, price } = req.body;

  if (typeof baseline !== "number" || typeof price !== "number") {
    return res.status(400).json({
      error: "baseline and price must be numbers"
    });
  }

  priceCache.set(symbol, baseline);
  const alert = crashDetector.check(symbol, price, priceCache.get(symbol));

  if (!alert) {
    priceCache.set(symbol, price);
    return res.json({ alert: null, message: "Drop did not exceed threshold" });
  }

  try {
    await persistAlert(alert);
    priceCache.set(symbol, price);
    return res.json({ alert });
  } catch (error) {
    console.error(`[alert] Failed to persist debug alert: ${error.message}`);
    return res.status(500).json({ error: "Failed to persist alert" });
  }
});

app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
  if (!ALERT_USER_ID) {
    console.warn("[alert] Set ALERT_USER_ID to persist crash alerts");
  }
  pollCoinGecko();
  setInterval(pollCoinGecko, POLL_INTERVAL_MS);
});