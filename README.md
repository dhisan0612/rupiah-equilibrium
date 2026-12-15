# Rupiah Equilibrium

Dashboard penelitian nilai tukar keseimbangan Rupiah terhadap USD dengan pendekatan BEER dan ARDL.

## Migrasi

Sumber: versi aktif AppDeploy 1797089672622, https://rupiah-equilibrium-4vmw91.v2.appdeploy.ai/.

- Lima menu, desain asli, dataset historis 49 triwulan (2014Q3–2026Q3), grafik, filter, ekspor CSV, dan simulasi dipertahankan.
- Tiga revisi teks Home dan Landasan Teori sudah diterapkan langsung pada `index.html`.
- Impor CSS di `src/dashboard.js` dihapus karena stylesheet sudah dimuat oleh `index.html`. Dengan demikian, browser dapat menjalankan aplikasi statis tanpa Vite atau Node.js.
- Konfigurasi Vite dan tes asli disimpan untuk pengembangan berikutnya.
- Skrip Python yang sebelumnya diunggah tidak perlu dijalankan lagi. Tiga revisi sudah diterapkan.

## Publikasi GitHub Pages

1. Buka Settings > Pages.
2. Pada Build and deployment, pilih Deploy from a branch.
3. Pilih branch main dan folder / (root), lalu Save.
4. Tunggu proses publikasi di tab Actions.

Alamat yang diharapkan: https://dhisan0612.github.io/rupiah-equilibrium/

Tidak perlu GitHub Actions khusus, database, atau paket AppDeploy berbayar.

## Pengembangan

Ubah `index.html` untuk isi dan navigasi, `src/styles.css` untuk tampilan, serta `src/dashboard.js` untuk data dan fungsi interaktif. Untuk uji lokal, jalankan `python -m http.server 8000` di direktori repository dan buka http://localhost:8000.

Dataset di dashboard adalah data yang tersedia pada versi AppDeploy, bukan audit ulang master dataset atau estimasi model. Verifikasi akademik terpisah tetap diperlukan.

## Pengembangan v2

Sepuluh menu, sidebar responsif, ringkasan dinamis, grafik misalignment dan nominal dengan rentang, dokumentasi validasi, kartu fundamental, kronologi deskriptif, publikasi, dan preset simulasi. Palet asli dan 49 observasi dipertahankan. Konstanta BEER diturunkan dari UECM yang dibulatkan. Tidak ada estimasi ulang atau imputasi fundamental. Master Excel, output EViews lengkap, interval ketidakpastian, dan dokumen publikasi belum tersedia; jangan mengisi dengan data rekaan. Checklist pengujian ada di tests/tests.json.
