# Panduan Deploy ke Render.com

## Prasyarat
- Repo sudah di-push ke GitHub: https://github.com/AhmadRiyansah/render-loadbalancer-security
- Akun Render.com sudah dibuat (bisa signup pakai akun GitHub Ahmad)

## Langkah Deploy
1. Login ke https://dashboard.render.com
2. Klik "New" -> "Blueprint"
3. Connect ke repo GitHub `render-loadbalancer-security`
4. Render akan otomatis membaca `render.yaml` dan menawarkan membuat 3 web service sekaligus
5. Klik "Apply" untuk mulai deploy ketiga instance
6. Tunggu proses build selesai (~2-5 menit per instance)
7. Setelah selesai, masing-masing instance akan punya URL sendiri, contoh:
   - https://loadbalancer-instance-1.onrender.com
   - https://loadbalancer-instance-2.onrender.com
   - https://loadbalancer-instance-3.onrender.com
8. Test tiap URL dengan mengakses `/`, `/api/health`, `/api/info`

## Catatan
- Render Free Tier akan "sleep" jika tidak ada trafik selama 15 menit,
  dan butuh ~30-60 detik untuk "wake up" saat diakses kembali.
  Ini perlu disebutkan di laporan sebagai limitasi free tier.