const express = require('express');
const os = require('os');
const app = express();
const PORT = process.env.PORT || 3000;
const INSTANCE_ID = process.env.INSTANCE_ID || os.hostname();
let requestCount = 0;
const startTime = Date.now();
app.use((req, res, next) => {
  requestCount++;
  next();
});
app.get('/', (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);
  res.send(`
    <html>
      <head>
        <title>Server Status Checker</title>
        <style>
          body { font-family: Arial, sans-serif; background: #1e1e2f; color: #f0f0f0; padding: 40px; }
          .card { background: #2a2a3d; padding: 24px; border-radius: 12px; max-width: 500px; }
          h1 { color: #4fd1c5; }
          .label { color: #a0a0b0; }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Server Status Checker</h1>
          <p><span class="label">Instance ID:</span> <b>${INSTANCE_ID}</b></p>
          <p><span class="label">Uptime:</span> ${uptimeSeconds} detik</p>
          <p><span class="label">Total Requests:</span> ${requestCount}</p>
          <p><span class="label">Waktu Server:</span> ${new Date().toISOString()}</p>
        </div>
      </body>
    </html>
  `);
});
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', instance: INSTANCE_ID });
});
app.get('/api/info', (req, res) => {
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);
  res.json({
    instance: INSTANCE_ID,
    uptimeSeconds,
    requestCount,
    serverTime: new Date().toISOString()
  });
});

// Untuk local development (npm start tetap bisa jalan seperti biasa)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} - Instance: ${INSTANCE_ID}`);
  });
}

// Export untuk Vercel serverless function
module.exports = app;