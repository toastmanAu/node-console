# NodeConsole

A Telegram Web App (TWA) — Bitcoin & CKB node RPC terminal. Opens as an inline popup inside Telegram. No chatbot commands, just a proper console UI.

## Features

- **Dark terminal UI** — monospace font, colour-coded output (keys, strings, numbers, booleans)
- **Bitcoin & CKB** — full RPC method library for both chains, grouped by category
- **Smart parameter forms** — select a method, fill in required fields, preview the full call before running
- **Node config stored locally** — URL, RPC user/pass saved in browser localStorage (never sent to anyone)
- **Connection status dots** — live green/red indicator per node in the top bar
- **Proxy server** — RPC calls go `Telegram → your server → your node` (keeps node off public internet)

## Architecture

```
Telegram app → POST /rpc → Express server (your Pi/VPS) → Bitcoin/CKB RPC → response
```

The server validates Telegram Web App `initData` so only you can use it.

## Setup

### 1. Create a Telegram bot
```
/newbot → @BotFather → get token
```

### 2. Deploy the server
```bash
git clone https://github.com/toastmanAu/node-console
cd node-console
npm install
cp .env.example .env
# Edit .env: add your TELEGRAM_BOT_TOKEN
npm start
```

The server needs to be accessible from the internet (or use a Cloudflare Tunnel / ngrok for local).

### 3. Set up the Web App in BotFather
```
/mybots → your bot → Bot Settings → Menu Button → Web App URL → https://your-server/
```

Or add an inline button that opens the Web App.

### 4. Configure nodes in the app
- Tap **⚙ nodes** in the top bar
- Enter your Bitcoin node RPC URL (e.g. `http://192.168.1.100:8332`) + credentials
- Enter your CKB node RPC URL (e.g. `http://192.168.1.87:8114`)
- Tap **test connection** to verify, then **Save**

Config is stored in your browser's localStorage — never leaves your device.

## Running on a Pi (LAN only + Cloudflare Tunnel)

```bash
# Start server
npm start

# Expose via cloudflared tunnel (already set up from webhook skill)
cloudflared tunnel --url http://localhost:3000
```

## RPC Methods Included

### Bitcoin
- Blockchain: getblockchaininfo, getblock, getblockhash, getmempoolinfo, getrawmempool, gettxout, getchaintips...
- Network: getnetworkinfo, getpeerinfo, getconnectioncount, getnettotals...
- Transactions: getrawtransaction, decoderawtransaction, sendrawtransaction...
- Mining: getmininginfo, getnetworkhashps, getblocktemplate...

### CKB (Nervos)
- Chain: get_tip_header, get_blockchain_info, get_block, get_header, get_current_epoch...
- Transaction: get_transaction, send_transaction, test_tx_pool_accept...
- Pool: tx_pool_info, get_raw_tx_pool...
- Network: local_node_info, get_peers, sync_state...
- Cell: get_live_cell, get_cells_capacity...

## Roadmap
- [ ] WyTerminal v3 integration (USB composite — no server needed)
- [ ] Save favourite/recent calls
- [ ] Response history with timestamps
- [ ] Mobile-optimised param entry (number pads etc)
- [ ] Multi-node support (multiple BTC/CKB instances)
