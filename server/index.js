require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
const crypto = require('crypto');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '';
const ALLOWED_USER = process.env.ALLOWED_USER_ID ? parseInt(process.env.ALLOWED_USER_ID) : null;

// ── Validate Telegram Web App init data ──────────────────────────────────────
function validateTelegramData(initData) {
  if (!BOT_TOKEN || !initData) return true; // dev mode — skip validation
  try {
    const params = new URLSearchParams(initData);
    const hash = params.get('hash');
    params.delete('hash');
    const dataCheckString = [...params.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`)
      .join('\n');
    const secretKey = crypto.createHmac('sha256', 'WebAppData').update(BOT_TOKEN).digest();
    const expectedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');
    return hash === expectedHash;
  } catch { return false; }
}

// ── RPC proxy ─────────────────────────────────────────────────────────────────
app.post('/rpc', async (req, res) => {
  const { initData, node, method, params = [] } = req.body;

  if (!validateTelegramData(initData)) {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  if (!node || !node.url) {
    return res.status(400).json({ error: 'No node configured' });
  }

  const { url, type, rpcUser, rpcPass } = node;
  const isAuth = rpcUser && rpcPass;

  try {
    const body = type === 'bitcoin'
      ? JSON.stringify({ jsonrpc: '1.0', id: 'nc', method, params })
      : JSON.stringify({ id: 1, jsonrpc: '2.0', method, params });

    const headers = { 'Content-Type': 'application/json' };
    if (isAuth) {
      headers['Authorization'] = 'Basic ' + Buffer.from(`${rpcUser}:${rpcPass}`).toString('base64');
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body,
      signal: AbortSignal.timeout(15000),
    });

    const data = await response.json();
    res.json({ ok: true, result: data.result ?? data, error: data.error ?? null });
  } catch (err) {
    res.json({ ok: false, error: err.message });
  }
});

// ── Health ────────────────────────────────────────────────────────────────────
app.get('/health', (_, res) => res.json({ ok: true, version: '0.1.0' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`NodeConsole server on :${PORT}`));
