# Panduan Deployment - Load Balancing & Keamanan Trafik

## Arsitektur
User -> Cloudflare Worker (round-robin + security headers + log push)
     -> 3 instance Vercel (Jakarta, Singapore, Frankfurt)
Worker -> Grafana Cloud (Loki) untuk visualisasi log

## 1. Deploy Instance ke Vercel
1. Login ke https://vercel.com pakai akun GitHub
2. Buat 3 project terpisah dari repo ini, masing-masing dengan environment variable:
   - Project 1: INSTANCE_ID=instance-1-jakarta
   - Project 2: INSTANCE_ID=instance-2-singapore
   - Project 3: INSTANCE_ID=instance-3-frankfurt
3. Vercel otomatis mendeteksi vercel.json dan men-deploy sebagai serverless function

## 2. Deploy Cloudflare Worker
1. Login ke https://dash.cloudflare.com
2. Buka "Workers & Pages" -> "Create Application" -> "Start with Hello World!"
3. Buka "Edit code", salin isi file cloudflare-worker/worker.js ke editor
4. Ganti LOKI_TOKEN dengan token asli (jangan commit token asli ke git)
5. Klik "Deploy"

## 3. Setup Grafana Cloud (Loki)
1. Daftar di https://grafana.com
2. Buat Access Policy dengan scope logs:write
3. Generate token, salin URL endpoint dan User ID dari halaman Loki
4. Masukkan ke variabel LOKI_URL, LOKI_USER, LOKI_TOKEN di kode worker.js

## Endpoint yang tersedia
- GET / - halaman status instance
- GET /api/health - health check
- GET /api/info - detail info instance dalam JSON

## Live URL
- Worker (endpoint utama): https://loadbalancer-security-worker.ahmad-230180169.workers.dev/
- Instance Jakarta: https://loadbalancer-instance-1.vercel.app/
- Instance Singapore: https://loadbalancer-instance-2.vercel.app/
- Instance Frankfurt: https://loadbalancer-instance-3.vercel.app/

## Catatan Keamanan
- Token API (GitHub, Grafana) tidak disimpan di repository ini
- Token Grafana disimpan sebagai secret langsung di Cloudflare dashboard
- Cloudflare Worker menambahkan header keamanan: HSTS, X-Frame-Options, X-Content-Type-Options