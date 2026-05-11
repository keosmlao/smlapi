require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const startedAt = new Date();

app.disable('x-powered-by');
app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));

// routes
app.use('/api/product', require('./routes/product.route'));
app.use('/api/invoice', require('./routes/invoice.route'));

app.get('/', (req, res) => {
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  res.type('html').send(`<!doctype html>
<html lang="lo">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>SMLAO Soft API</title>
  <style>
    :root {
      color-scheme: light;
      --ink: #172033;
      --muted: #64748b;
      --line: #dbe3ef;
      --soft: #f6f8fb;
      --brand: #0f766e;
      --brand-dark: #115e59;
      --accent: #f59e0b;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: var(--ink);
      background: linear-gradient(180deg, #ffffff 0%, #eef4f7 100%);
    }
    main {
      width: min(1120px, calc(100% - 32px));
      margin: 0 auto;
      padding: 40px 0;
    }
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(320px, .85fr);
      gap: 28px;
      align-items: stretch;
    }
    .panel {
      border: 1px solid var(--line);
      border-radius: 8px;
      background: rgba(255,255,255,.9);
      box-shadow: 0 20px 50px rgba(15, 23, 42, .08);
    }
    .intro {
      padding: 34px;
    }
    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: var(--brand-dark);
      font-size: 13px;
      font-weight: 800;
      letter-spacing: .02em;
      text-transform: uppercase;
    }
    .dot {
      width: 9px;
      height: 9px;
      border-radius: 999px;
      background: #22c55e;
      box-shadow: 0 0 0 5px rgba(34,197,94,.14);
    }
    h1 {
      margin: 18px 0 12px;
      font-size: clamp(36px, 6vw, 64px);
      line-height: 1;
      letter-spacing: 0;
    }
    p {
      margin: 0;
      color: var(--muted);
      line-height: 1.65;
      font-size: 16px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 28px;
    }
    a.button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 42px;
      padding: 0 16px;
      border-radius: 6px;
      font-weight: 800;
      text-decoration: none;
      color: #fff;
      background: var(--brand);
    }
    a.button.secondary {
      color: var(--ink);
      background: #fff;
      border: 1px solid var(--line);
    }
    .status {
      padding: 26px;
      display: grid;
      gap: 16px;
      align-content: start;
    }
    .metric {
      display: flex;
      justify-content: space-between;
      gap: 18px;
      padding: 14px 0;
      border-bottom: 1px solid var(--line);
      font-size: 14px;
    }
    .metric:last-child { border-bottom: 0; }
    .metric span:first-child { color: var(--muted); }
    .metric span:last-child { font-weight: 800; text-align: right; }
    .section {
      margin-top: 28px;
      padding: 26px;
    }
    h2 {
      margin: 0 0 18px;
      font-size: 20px;
      letter-spacing: 0;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }
    .endpoint {
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 16px;
      background: var(--soft);
    }
    code {
      display: block;
      overflow-x: auto;
      color: #0f172a;
      font-size: 14px;
      white-space: nowrap;
    }
    .tag {
      display: inline-block;
      margin-bottom: 10px;
      padding: 4px 8px;
      border-radius: 999px;
      background: rgba(245,158,11,.14);
      color: #92400e;
      font-size: 12px;
      font-weight: 800;
    }
    @media (max-width: 820px) {
      main { padding: 24px 0; }
      .hero, .grid { grid-template-columns: 1fr; }
      .intro, .status, .section { padding: 22px; }
    }
  </style>
</head>
<body>
  <main>
    <section class="hero">
      <div class="panel intro">
        <div class="eyebrow"><span class="dot"></span>SMLAO Soft Co,Ltd</div>
        <h1>SML API</h1>
        <p>API service ສຳລັບດຶງຂໍ້ມູນສິນຄ້າ, ໝວດໝູ່, ຍີ່ຫໍ້, ຫົວໜ່ວຍ ແລະ invoice ຈາກຖານຂໍ້ມູນ SML ໄປຍັງ POS.</p>
        <div class="actions">
          <a class="button" href="/health">Health Check</a>
          <a class="button secondary" href="#endpoints">View Endpoints</a>
        </div>
      </div>
      <aside class="panel status">
        <div class="metric"><span>Status</span><span>Online</span></div>
        <div class="metric"><span>Base URL</span><span>${baseUrl}</span></div>
        <div class="metric"><span>Port</span><span>${PORT}</span></div>
        <div class="metric"><span>Started</span><span>${startedAt.toLocaleString('lo-LA')}</span></div>
        <div class="metric"><span>Auth</span><span>x-hashkey</span></div>
      </aside>
    </section>

    <section id="endpoints" class="panel section">
      <h2>Endpoints</h2>
      <div class="grid">
        <div class="endpoint"><span class="tag">Products</span><code>GET /api/product/:customerId</code></div>
        <div class="endpoint"><span class="tag">Categories</span><code>GET /api/product/:customerId/categories</code></div>
        <div class="endpoint"><span class="tag">Brands</span><code>GET /api/product/:customerId/brands</code></div>
        <div class="endpoint"><span class="tag">Units</span><code>GET /api/product/:customerId/units</code></div>
        <div class="endpoint"><span class="tag">Invoices</span><code>GET /api/invoice/:customerId</code></div>
        <div class="endpoint"><span class="tag">Invoice Detail</span><code>GET /api/invoice/:customerId/:docNo</code></div>
      </div>
    </section>
  </main>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.json({
    ok: true,
    service: 'smlapi',
    company: 'SMLAO Soft Co,Ltd',
    uptime: Math.round(process.uptime()),
    started_at: startedAt.toISOString(),
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    path: req.originalUrl,
  });
});

app.use((err, req, res, next) => {
  console.error('[smlapi] unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
  });
});

app.listen(PORT, () => {
  console.log(`SML API running on port ${PORT}`);
});
