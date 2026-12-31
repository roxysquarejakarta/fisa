# Audit source code FISA (Tahap 1)

> Tahap 4: butir kritis 1–3 sudah diperbaiki; butir 4 kini tercakup cadangan `lcfd_v6_backup`; tanggal statistik sudah diperbaiki.

Satu file HTML: CSS, data dummy, logika, dan tampilan tergabung. Tidak ada backend; semua data di localStorage (`lcfd_v6`).

## Kritis (risiko kehilangan data)
1. `load()`: bila JSON rusak atau `t`/`r`/`lb` tidak ada, aplikasi membuat data dummy, dan penyimpanan berikutnya menimpa data lama. **Terbukti lewat uji.**
2. `migrateStock()`: bila semua transaksi stok dihapus, saat dibuka lagi `kopi` dan `sa` (stok awal) dibuang lalu diisi dummy. **Terbukti lewat uji.** Data lama tanpa penanda `v:4`/`v:5` juga ikut dibuang.
3. `save()`: kegagalan menyimpan (mis. kuota penuh) diabaikan, pengguna tetap melihat pesan sukses.
4. `load()`: tabel `ck9` format lama dihapus tanpa cadangan.

## Fungsional
- Statistik "hari ini" dan tanggal awal logbook memakai `2026-12-18` tertulis tetap (logbook lalu ditimpa tanggal hari ini).
- ID dibuat dengan `max+1`: akan bentrok bila dipakai beberapa pengguna.
- Waktu mengikuti jam perangkat, belum dikunci ke Asia/Jakarta.

## Keamanan
- Belum ada login, hak akses, audit log, backup, atau restore.
- Nomor identitas dan nomor HP tersimpan terbuka di browser.
- Hapus bersifat permanen (hanya klik dua kali), belum soft delete.

## Catatan
- Pengosongan `tstok`, `tmasuk`, `tkeluar` di `load()` **aman**: ketiganya dihitung ulang dari Stock Coffeebreak.
