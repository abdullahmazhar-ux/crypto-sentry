const express = require("express");

const app = express();
const PORT = 3001;

app.get("/", (req, res) => {
  res.json({ message: "Crypto Sentry surveillance engine is running" });
});

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    service: "crypto-sentry-surveillance",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime())
  });
});

app.listen(PORT, () => {
  console.log(`Express server running on http://localhost:${PORT}`);
});
