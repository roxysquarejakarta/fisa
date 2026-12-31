# Inventaris fitur, field, dan struktur data

Kunci penyimpanan: `localStorage.lcfd_v6` = `{t:{<tab>:[baris]}, r:[kamar], lb:{r:{<tanggal>:laporan}, n:[notes]}, sa:{<bulan>:{<barang>:stokAwal}}}`

## 1. Front Desk & Dashboard

| Tab (key) | Field | Sifat |
|---|---|---|
| Buku Tamu (`tamu`) | tanggal:date, nama, id, hp, pt, perlu, masuk:time, keluar:time, petugas, status [Di Gedung/Selesai] | input |
| Paket Barang (`paket`) | tanggal:date, jam:time, resi, pengirim, kurir, isi, tujuan, penerima, petugas, status [Di Resepsionis/Sudah Diambil] | input |
| Catatan Receptionist (`catatan`) | tanggal:date, shift [1/2], catatan, petugas, status [Follow Up/Done] | input |
| Database Tenant (`tenant`) | lantai [LG/G/UG/1], blok, nama, pemilik, telp, usaha, status [Aktif/Kosong] | input |
| Laporan Harian RCPT-8 (`rcpt`) | tanggal:date, shift [1/2], jam:time, uraian, petugas, status [Draft/Archived] | input |

## 2. Mess & Housekeeping

| Tab (key) | Field | Sifat |
|---|---|---|
| Tamu Mess (`mtamu`) | nama, pt, training, cabang, jk [L/P], kamar, masuk:date, keluar:date, pic, status [Reservasi/Menginap/Check-out] | input |
| Kunci Akses Hilang (`kunci`) | tanggal:date, no, jenis [FINGERTECH/VINGCARD], kejadian [Hilang/Terbawa Checkout], nama, ket, status [Belum Diganti/Denda Lunas/Ditemukan/Kunci Baru Dibuat] | input |
| Baterai (`baterai`) | tanggal:date, perangkat [Vingcard Pintu/Remote AC/Mic Wireless/Remote TV/Remote Proyektor/Pointer / Clicker/Jam Dinding], lokasi, jenis [A2/A3/9V/CR2032], jumlah:number, petugas, status [Diganti/Perlu Cek] | input |
| Checklist Kamar (`cekmess`) | tanggal:date, kamar, kmr [√/X], toilet [√/X], ket, petugas, status [Bersih/Perlu Ulang] | input |
| Jadwal Clearup (`clearup`) | tanggal:date, area, jenis [Clearup/Makeup/Washing], crew, jam:time, status [Scheduled/In Progress/Completed] | input |
| JO Housekeeping (`jo`) | no, tanggal:date, lokasi, kerja, minta, status [Pending/Proses/Selesai] | input |

## 3. Training & Fasilitas

| Tab (key) | Field | Sifat |
|---|---|---|
| Ruang Training (`ptrain`) | tanggal:date, ruang, pt, event, peserta:number, pic, petugas, mulai:time, selesai:time, status [Terjadwal/Berlangsung/Selesai] | input |
| Fitness & Karaoke (`pfit`) | tanggal:date, ruang [FITNESS - 7/KARAOKE - 7], pt, divisi, peserta:number, mulai:time, selesai:time, pj, petugas, ket, status [Terjadwal/Selesai] | input |
| Peralatan Fitness (`alat`) | alat, jumlah:number, satuan, merk, cek:date, kondisi [Baik/Perlu Servis/Rusak] | input |
| Checklist Fitness (`cfit`) | tanggal:date, pintu [√/X], lantai [√/X], kursi [√/X], meja [√/X], cermin [√/X], jendela [√/X], ac [√/X], peralatanfitness [√/X], areatepiluar [√/X], ruangganti [√/X], loker [√/X], ket, petugas, status [Bersih/Perlu Ulang] | input |
| Checklist Karaoke (`ckar`) | tanggal:date, pintu [√/X], lantai [√/X], sofa [√/X], meja [√/X], lemarirak [√/X], laci [√/X], jendela [√/X], monitor [√/X], infokus [√/X], pckaraoke [√/X], ket, petugas, status [Bersih/Perlu Ulang] | input |
| Checklist Ruang Lt. 9 (`cr9`) | tanggal:date, ruangan, pintu [√/X], lantai [√/X], kursi [√/X], meja [√/X], whiteboard [√/X], lemariamply [√/X], dindingwallpaper [√/X], ac [√/X], ket, petugas, status [Bersih/Perlu Ulang] | input |
| Checklist Koridor Lt. 9 (`ck9`) | tanggal:date, l_lantai [√/X], l_kacajendela [√/X], l_kursisofa [√/X], l_meja [√/X], l_tv [√/X], l_tangga [√/X], l_ac [√/X], l_dispenser [√/X], l_aparhydrant [√/X], c_meja [√/X], c_kursi [√/X], c_dispenser [√/X], c_kulkas [√/X], c_lacirak [√/X], c_wastafel [√/X], c_kitchensink [√/X], c_ac [√/X], c_apar [√/X], t_wastafel [√/X], t_cermin [√/X], t_jendela [√/X], t_urinoircloset [√/X], ket, petugas, status [Bersih/Perlu Ulang] | input |
| Cek Channel TV Kabel (`tv`) | tanggal:date, kamar, dicek:number, masalah, petugas, status [OK/Ada Gangguan] | input |

## 4. Catering

| Tab (key) | Field | Sifat |
|---|---|---|
| Jadwal Catering (`jcat`) | tanggal:date, catering, jenis [Sarapan Pagi/Makan Siang/Makan Malam/Break Pagi/Break Sore], jam:time, penerima, sec, ket, status [Terjadwal/Diterima/Terlambat] | input |
| Paket Makan (`pmakan`) | tanggal:date, jenis [Sarapan Pagi/Makan Siang/Makan Malam/Break Pagi/Break Sore], training, jumlah:number, pengambil, jam:time, petugas, status [Belum Diambil/Sudah Diambil] | input |
| Vendor Catering (`vendor`) | nama, kontak, telp, menu, hari, status [Aktif/Nonaktif] | input |

## 5. Stok & Logistik

| Tab (key) | Field | Sifat |
|---|---|---|
| Stock Coffeebreak (`kopi`) | tanggal:date, barang, jenis, tambah:number, ambil:number, sisa:number, kt, ka, petugas, peminjam, spinjam [Belum Dikembalikan/Sudah Dikembalikan], ketpinjam, tglkembali:date, status [Aman/Menipis/Minus] | input |
| Stocklist (`tstok`) | periode, kode, nama, awal:number, masuk:number, keluar:number, akhir:number, dipinjam:number, satuan, status [Aman/Menipis/Minus] | turunan (otomatis) |
| Stocklist Masuk (`tmasuk`) | tanggal:date, kode, nama, jenis, jumlah:number, ket, petugas | turunan (otomatis) |
| Stocklist Keluar (`tkeluar`) | tanggal:date, kode, nama, jenis, jumlah:number, ket, petugas | turunan (otomatis) |

## 6. Maintenance

| Tab (key) | Field | Sifat |
|---|---|---|
| Komplainan (`komplain`) | tanggal:date, uraian, lokasi, pelapor, petugas, me, penyebab, penyelesaian, tglsel:date, status [Open/Progress/Selesai] | input |
| Checklist Kerusakan (`kerusakan`) | tanggal:date, aksesoris, lokasi, ket, petugas, progress, status [Open/Progress/Selesai] | input |
| Preventive AC (`preventive`) | tanggal:date, ruang, komplain, jenis, kategori, petugas, ket, status [Terjadwal/Selesai] | input |
| Pengecekan APAR (`apar`) | tanggal:date, noapar, lokasi, tabungditempat [√/X], tuas [√/X], pinsegel [√/X], indikatortekanan [√/X], selang [√/X], exp:date, petugas, status [OK/Perlu Tindakan] | input |
| Point CCTV (`cctv`) | tanggal:date, channel:number, lokasi, posisi, view, monitor [Baik/Rusak], tampilan [Baik/Buram/Mati], merekam [Ya/Tidak], petugas, status [OK/Perlu Tindakan] | input |

## 7. Arsip

| Tab (key) | Field | Sifat |
|---|---|---|
| Arsip Laporan RCPT-8 (`arsiplap`) | tanggal:date, shift [1/2/1-2], petugas, kegiatan:number, komplain:number, file, status [Archived/Draft] | input |
| Dokumen Training (`dokpel`) | nodok, judul, tanggal:date, pt, peserta:number, pic, jenis, status [Tersimpan/Perlu Dilengkapi] | input |
| Arsip File Kerja (`arsipfile`) | nama, kategori, periode, tglarsip:date, oleh, lokasi, status [Aktif/Diarsipkan] | input |

## Di luar tabel

- Denah Kamar (`db.r`): `n` nomor, `s` status (Terisi/Kosong/Kotor/Rusak), `g` nama tamu.
- Logbook RCPT-8 (`db.lb.r[tanggal]`): `pet[{n,off}]`, `shift`, `status`, `items[{id,jam,teks,kat,pet,tag}]`.
- Notes komplain (`db.lb.n`): `id, box, teks, tgl, st, done`.
