# Visualisasi Data Keamanan Cloud Menggunakan Grafana Free Tier dan Cloudflare Logs

Tugas Project Case Study - Mata Kuliah Keamanan Informasi
Universitas Malikussaleh

## Deskripsi

Sistem load balancing round-robin dengan keamanan trafik HTTPS dan visualisasi log real-time, dibangun menggunakan kombinasi layanan cloud gratis:

- **Vercel** — hosting 3 instance aplikasi (simulasi region Jakarta, Singapore, Frankfurt)
- **Cloudflare Workers** — reverse proxy untuk load balancing, header keamanan, dan pengiriman log
- **Grafana Cloud (Loki)** — visualisasi log request secara real-time

## Arsitektur
