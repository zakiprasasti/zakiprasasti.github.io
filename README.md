# Zaki Prasasti — Online Resume

Website resume online bergaya **Modern Executive Minimalist** dengan dukungan **Bilingual (EN / ID)**, mode **Light / Dark**, filter keahlian & pengalaman, serta fitur **Save PDF / Print** yang diformat rapi untuk rekruter.

## Struktur File

- `index.html` — Struktur semantik HTML5 + metadata SEO & Open Graph
- `styles.css` — Desain responsif modern dan aturan cetak `@media print` (A4)
- `app.js` — Data CV bilingual (Inggris & Indonesia) serta logika interaktif
- `.nojekyll` — Memastikan GitHub Pages menyajikan file statis langsung tanpa Jekyll

## Cara Publikasi ke GitHub Pages

1. **Buat repository baru di GitHub**:
   - Untuk URL utama (`https://<username>.github.io`), beri nama repository: `<username>.github.io`
   - Atau untuk URL sub-path (`https://<username>.github.io/resume`), beri nama repository bebas (misalnya `resume`)
2. **Hubungkan dan push dari folder ini**:
   ```bash
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
3. **Aktifkan GitHub Pages**:
   - Buka repository di GitHub → **Settings** → **Pages**
   - Pada **Source**, pilih **Deploy from a branch**
   - Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**
   - Tunggu 1–2 menit hingga tautan GitHub Pages aktif.

## Preview Lokal

Jalankan server statis sederhana dari folder project:

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080`.
