# Panduan Kelompok: Pembagian Tugas, Commit, dan Persiapan UAS

## 1. Status Output Wajib

| No | Output | Status |
|----|--------|--------|
| 1 | Bukti kunjungan onsite (foto + identitas mitra) | Sudah ada di laporan; pastikan foto ikut dikumpulkan |
| 2 | Ringkasan observasi | `docs/01-analisis-kebutuhan.md` |
| 3 | Problem statement & analisis kebutuhan | `docs/01-analisis-kebutuhan.md` |
| 4 | Flowchart / pseudocode | `docs/02-desain-logika.md` |
| 5 | Source code TypeScript | `src/` |
| 6 | Repository GitHub | **Harus dibuat kelompok** |
| 7 | README.md | `README.md` (isi URL repo) |
| 8 | Riwayat commit tiap anggota | **Harus dikerjakan bertahap oleh kelompok** |
| 9 | Dokumentasi pengujian | `docs/03-pengujian.md` (tambah screenshot) |
| 10 | Bukti validasi ke mitra | **Harus dilakukan kelompok**, isi tabel di `docs/03-pengujian.md` |
| 11 | Presentasi & demo UAS | Persiapkan dengan bagian 4 di bawah |

## 2. Saran Pembagian Tugas dan Rencana Commit

Rubrik menilai riwayat commit yang menunjukkan proses dan kontribusi yang bisa ditelusuri, jadi **lakukan commit sendiri-sendiri dari akun masing-masing, secara bertahap, dengan waktu yang sebenarnya.** Jangan memasukkan semuanya dalam satu commit.

| Anggota | Bagian | Contoh pesan commit |
|---------|--------|---------------------|
| Arkana | `types.ts`, `data.ts`, `validasiInput`, `buatBooking` | "menambahkan tipe data dan data master", "menambahkan validasi input booking" |
| Maulana | `hitungBiayaPaket`, `hitungModalPaket`, `cekDriverTersedia`, `cariDriverTersedia`, `ubahJadwal` | "menambahkan kalkulasi biaya paket", "menambahkan penjadwalan driver", "menambahkan fitur ubah jadwal" |
| Sultan | `verifikasiDP`, `catatPembayaran`, `cetakInvoice`, `hitungLaporanLabaRugi`, `main.ts` | "menambahkan verifikasi DP", "menambahkan laporan laba rugi", "menambahkan menu CLI" |
| Bersama | `test.ts`, dokumentasi, README | "menambahkan test case", "melengkapi README" |

Urutan kerja yang disarankan: (1) buat repo dan commit README awal, (2) types + data, (3) function satu per satu, (4) menu CLI, (5) test case, (6) perbaikan setelah validasi mitra.

Perintah dasar Git:
```bash
git init
git add .
git commit -m "menambahkan tipe data dan data master"
git branch -M main
git remote add origin <URL-REPOSITORY>
git push -u origin main
```

## 3. Penjelasan Kode (untuk Penilaian Pemahaman Individu, 25%)

**Setiap anggota harus bisa menjelaskan seluruh program, bukan hanya bagiannya sendiri.** Dosen dapat meminta menjelaskan kode, memprediksi output, dan memodifikasi kode langsung.

| File | Tugas |
|------|-------|
| `types.ts` | Mendefinisikan bentuk data (`Booking`, `Destinasi`, dst.) agar TypeScript bisa memeriksa tipe |
| `data.ts` | Menyimpan konstanta dan data contoh; mengubah harga cukup di sini |
| `functions.ts` | Semua logika: validasi, hitung biaya, driver, DP, ubah jadwal, invoice, laporan |
| `main.ts` | Menampilkan menu, membaca input pengguna, memanggil function |
| `test.ts` | Menjalankan 29 skenario dan mencetak lulus/gagal |

Konsep yang dipakai dan lokasinya:
- **Variabel & tipe data:** `let jalan = true`, `const garis`, interface di `types.ts`
- **Operator & ekspresi:** `hargaPerOrang * peserta`, `totalBiaya * PERSEN_DP_MINIMAL`
- **Seleksi:** `if` di `verifikasiDP`, `switch` di `main.ts`, operator ternary di `hitungBiayaPaket`
- **Perulangan:** `for...of` di `cekDriverTersedia`, `while` di `main.ts`
- **Array / Object:** `Booking[]`, `Record<string, number>` di `hitungLaporanLabaRugi`
- **Function dengan parameter & return:** semua function di `functions.ts`

## 4. Latihan Pertanyaan dan Modifikasi Dosen

Pertanyaan yang mungkin muncul:
1. Kenapa `verifikasiDP` mengecek `dpDibayar <= 0` lebih dulu sebelum yang lain?
2. Apa guna parameter `abaikanId` di `cekDriverTersedia`?
3. Kenapa `validasiInput` mengembalikan array, bukan `true/false`?
4. Apa output `verifikasiDP(10000000, 3000000)`? (Jawab: `DP_VALID`, karena tepat 30% dan memakai `>=`.)
5. Kenapa pendapatan di laporan hanya dari booking DP valid atau lunas?

Modifikasi sederhana yang bisa diminta, dan di mana mengerjakannya:
- Ubah DP minimal menjadi 50%: ubah `PERSEN_DP_MINIMAL` di `data.ts`.
- Tambah destinasi baru: tambah satu objek di `DAFTAR_DESTINASI`.
- Tambah driver: tambah satu objek di `DAFTAR_DRIVER`.
- Ubah batas peserta: ubah `MAKS_PESERTA`.
- Tambah diskon 10% untuk booking di atas 40 orang: tambahkan `if` di `hitungBiayaPaket`.
- Tambah status "DIBATALKAN": tambah nilai pada `StatusPembayaran` dan penanganannya.

## 5. Hal yang Perlu Dilakukan Sebelum Dikumpulkan

1. Konfirmasi ke mitra: harga, modal, nama driver, dan periode high season yang asli, lalu ganti `data.ts`.
2. Pastikan semua anggota bisa menjalankan `npm install` dan `npm start` di laptop masing-masing.
3. Demo program ke mitra dan isi tabel validasi di `docs/03-pengujian.md`.
4. Tambahkan screenshot hasil `npm test` dan foto demo ke mitra.
5. Sesuaikan Bab III laporan agar konsisten dengan dokumen analisis ini, termasuk memperbaiki salah ketik dan menambahkan batasan masalah.
6. Tunggu pengumuman teknis pengumpulan dari dosen.