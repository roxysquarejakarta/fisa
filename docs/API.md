# Kontrak API FISA v1 (rancangan; backend belum ada)

## Aturan umum
- Basis `/api`, HTTPS, JSON. Header `Authorization: Bearer <token>` untuk semua endpoint kecuali login.
- Sukses: `{"ok":true,"data":…,"meta":{…}}`. Gagal: `{"ok":false,"error":{"code":"…","message":"…","fields":{}}}`.
- Kode: 400 VALIDATION, 401 UNAUTHENTICATED, 403 FORBIDDEN, 404 NOT_FOUND, 409 VERSION_CONFLICT / DUPLICATE, 429 RATE_LIMITED, 500 SERVER_ERROR.
- Server mengisi `id` dan metadata (`meta.schema.json`); nilai dari klien diabaikan.
- `PUT` dan `DELETE` wajib membawa `version`; bila sudah berubah, balas 409.
- `DELETE` adalah soft delete. Semua perubahan menulis audit log dalam transaksi yang sama.
- Waktu disimpan ISO 8601 (+07:00); field tanggal `YYYY-MM-DD`, jam `HH:mm`.
- Daftar mendukung `?q=&dari=&sampai=&page=&limit=`.

## Autentikasi
| Endpoint | Akses |
|---|---|
| POST /auth/login `{username,password}` | publik, dibatasi percobaannya |
| POST /auth/logout, GET /auth/me | login |

## Data operasional
Tiap koleksi: `GET`, `POST`, `PUT /:id`, `DELETE /:id`. Receptionist: lihat, tambah, ubah. Hapus: Administrator.

| Modul | Tab | Path | Schema |
|---|---|---|---|
| 1 | Buku Tamu | /guests | tamu |
| 1 | Paket Barang | /paket | paket |
| 1 | Catatan Receptionist | /catatan | catatan |
| 1 | Database Tenant | /tenant | tenant |
| 1 | Laporan Harian RCPT-8 | /rcpt | rcpt |
| 2 | Tamu Mess | /mess/guests | mtamu |
| 2 | Kunci Akses Hilang | /kunci | kunci |
| 2 | Baterai | /baterai | baterai |
| 2 | Checklist Kamar Mess 8 | /cekmess | cekmess |
| 2 | Jadwal Clearup | /clearup | clearup |
| 2 | JO Housekeeping | /jo | jo |
| 3 | Ruang Training | /ptrain | ptrain |
| 3 | Fitness & Karaoke | /pfit | pfit |
| 3 | Peralatan Fitness | /alat | alat |
| 3 | Checklist Fitness | /cfit | cfit |
| 3 | Checklist Karaoke | /ckar | ckar |
| 3 | Checklist Ruang Lt. 9 | /cr9 | cr9 |
| 3 | Checklist Koridor Lt. 9 | /ck9 | ck9 |
| 3 | Cek Channel TV Kabel | /tv | tv |
| 4 | Jadwal Catering | /jcat | jcat |
| 4 | Paket Makan | /pmakan | pmakan |
| 4 | Vendor Catering | /vendor | vendor |
| 5 | Stock Coffeebreak | /stock/movements | kopi |
| 6 | Komplainan | /komplain | komplain |
| 6 | Checklist Kerusakan | /kerusakan | kerusakan |
| 6 | Preventive AC | /preventive | preventive |
| 6 | Pengecekan APAR | /apar | apar |
| 6 | Point CCTV | /cctv | cctv |
| 7 | Arsip Laporan RCPT-8 | /arsiplap | arsiplap |
| 7 | Dokumen Training | /dokpel | dokpel |
| 7 | Arsip File Kerja | /arsipfile | arsipfile |
| 2 | Checklist Mess 7 | /ck7 | ck7 |
| 2 | Checklist Koridor Mess 8 | /k8 | k8 |

## Endpoint khusus
| Endpoint | Akses |
|---|---|
| GET /dashboard | login |
| GET /stock (dihitung dari movements dan stok awal) | login |
| PUT /stock/opening/:bulan | login |
| GET /mess/rooms, PUT /mess/rooms/:n | login |
| GET /logbook/:tanggal, PUT /logbook/:tanggal | login |
| GET, POST /notes; PUT, DELETE /notes/:id | login |
| GET, POST /handovers; POST /handovers/:id/accept | login; accept hanya penerima |
| GET, POST /admin/users; PUT /admin/users/:id (termasuk reset password, nonaktif) | Administrator |
| GET /admin/audit-logs, GET /admin/audit-logs/export | Administrator |
| POST, GET /admin/backups; GET /admin/backups/:id/download | Administrator |
| POST /admin/restore/validate, POST /admin/restore `{backupId,konfirmasi:"RESTORE"}` | Administrator; backup otomatis dibuat dulu |

Audit log tidak punya endpoint ubah atau hapus. Password hanya disimpan sebagai hash di server.

## Perlu diselesaikan saat integrasi (Tahap 6)
- Form saat ini menyimpan angka sebagai teks; klien harus mengubahnya ke number.
- Field wajib baru satu per koleksi (kolom pertama); perlu ditetapkan bersama pengguna.
- Path `POST /admin/backup` pada dokumen awal menjadi `POST /admin/backups`.
