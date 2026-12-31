# Memasang FISA dengan GitHub

1. Buat repository **aplikasi** (publik), unggah seluruh isi folder FISA, lalu Settings → Pages → Deploy from a branch → `main` / root.
2. Buat repository **data** terpisah (mis. `fisa-data`), centang *Add a README*. Publik hanya untuk data contoh; data asli wajib **Private**.
3. Buat token: foto profil → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate. *Repository access*: hanya repository data. *Permissions*: Contents = Read and write. Salin token.
4. Buka alamat Pages di komputer kantor, isi layar pengaturan, lalu login.
5. Akun petugas: tombol **Akun & Audit** (hanya Administrator).

## Perlu diketahui
- Akun tersimpan per browser. Di komputer rumah, ulangi langkah 4.
- Lupa password petugas: simpan ulang username yang sama dengan password baru. Lupa password Administrator: hapus data situs di browser, lalu atur ulang.
- Token kedaluwarsa atau dicabut: hapus data situs, atur ulang (pastikan status "Tersimpan" lebih dulu).
- Pemulihan data: riwayat commit `data/db.json` di repository data. Belum ada tombol backup/restore di aplikasi.
- Peran hanya dibatasi oleh aplikasi, dan nama pada commit hanya label.
- Logout otomatis setelah 15 menit tidak dipakai.
