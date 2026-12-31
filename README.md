# FISA – Frontdesk Interactive Smart Application

## Menjalankan
Buka `index.html`, atau unggah seluruh isi folder ke repository dan aktifkan GitHub Pages (Settings → Pages).

## Status
Selesai: Tahap 1 (audit), Tahap 2 (inventaris), Tahap 3 (pemisahan file).
Tahap 4 (sebagian): bug kritis 1–3 di `docs/AUDIT.md` diperbaiki, data asli dicadangkan sekali ke `lcfd_v6_backup`, statistik "hari ini" memakai tanggal Asia/Jakarta. **Belum untuk data operasional.**

Data masih di localStorage. `data/seed/demo.json` adalah salinan data dummy (fiktif) dan belum dibaca aplikasi.

Urutan `<script>` di `index.html` tidak boleh diubah.

Tab dan kolom checklist sudah mengikuti File Kerja (`assets/js/excel-format.js`). Data Excel belum diimpor.

## Belum dikerjakan
Tahap 4–11: modularisasi penuh, schema & kontrak API, storage terpusat, login & hak akses, audit log, shift handover, backup/restore, pengujian menyeluruh, deployment.
