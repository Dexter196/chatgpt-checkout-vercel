# ChatGPT Checkout Generator v2.0 — Vercel Edition

## Deploy ke Vercel

### Cara 1: Drag & Drop (paling mudah)
1. Buka [vercel.com](https://vercel.com) dan login
2. Klik **Add New → Project**
3. Pilih **"Import Third-Party Git Repository"** atau gunakan **Vercel CLI**
4. Atau drag & drop folder ini ke dashboard Vercel

### Cara 2: Via Vercel CLI
```bash
npm install -g vercel
cd chatgpt-checkout-vercel
vercel
```
Ikuti promptnya, selesai!

### Cara 3: GitHub + Vercel (Recommended)
1. Push folder ini ke repo GitHub kamu
2. Login Vercel → **New Project** → Import dari GitHub
3. Klik **Deploy** — otomatis!

## Struktur Project

```
chatgpt-checkout-vercel/
├── vercel.json          ← Routing config
├── package.json         ← Dependencies
├── api/
│   ├── _helpers.js      ← Shared utils
│   ├── account.js       ← GET account info
│   ├── check-ip.js      ← Check proxy IP
│   ├── checkout.js      ← Generate checkout (manual proxy)
│   ├── generate-external.js ← Generate via external API
│   ├── promo-check.js   ← Check promo eligibility
│   └── proxy.js         ← Custom proxy fetch
└── public/
    └── index.html       ← Frontend UI
```

## Catatan

- Vercel Serverless Functions timeout default **10 detik** (free plan)
- Upgrade ke Pro untuk timeout lebih panjang (60 detik)
- Mode Manual Proxy mungkin lambat tergantung proxy yang digunakan

## Disclaimer

Untuk tujuan edukasi dan eksperimental.
