# FISA – Frontdesk Interactive Smart Application

## Menjalankan
Buka `index.html`, atau unggah seluruh isi folder ke repository dan aktifkan GitHub Pages (Settings → Pages).

## Status
Selesai: Tahap 1 (audit), Tahap 2 (inventaris), Tahap 3 (pemisahan file).
Tahap 4 (sebagian): bug kritis 1–3 di `docs/AUDIT.md` diperbaiki, data asli dicadangkan sekali ke `lcfd_v6_backup`, statistik "hari ini" memakai tanggal Asia/Jakarta. **Belum untuk data operasional.**

Data disimpan di GitHub dengan cadangan di localStorage. `data/seed/demo.json` adalah salinan data dummy (fiktif) dan belum dibaca aplikasi.

Urutan `<script>` di `index.html` tidak boleh diubah.

Tab dan kolom checklist sudah mengikuti File Kerja (`assets/js/excel-format.js`). Data Excel belum diimpor.

Tahap 5: rancangan schema (`data/schemas/`) dan kontrak API (`docs/API.md`).

Tahap 6 (dan dasar Tahap 7): penyimpanan GitHub, login, peran, audit log. Lihat `docs/GITHUB.md`.

## Belum dikerjakan
Sisa Tahap 4 (modularisasi penuh), Tahap 8–11: storage terpusat, login & hak akses, audit log, shift handover, backup/restore, pengujian menyeluruh, deployment.
