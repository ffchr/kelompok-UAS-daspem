# Dokumentasi Pengujian

Pengujian otomatis ada di `src/test.ts` dan dijalankan dengan `npm test`.
Hasil di bawah diperoleh dari eksekusi program: **29 test case, 29 lulus, 0 gagal**.

## 1. Test Case

Data contoh: `TRP-001` (Bali, 30 orang, 5 Feb 2027, total Rp45.000.000, DP Rp15.000.000, driver D01) dan `TRP-002` (Outbound Batu, 20 orang, 12 Feb 2027, total Rp5.000.000, DP Rp1.000.000, driver D02).

| Kode | Kategori | Skenario | Hasil yang diharapkan | Hasil |
|------|----------|----------|-----------------------|-------|
| TC01 | Normal | Biaya Bali, 30 orang, hari biasa | Rp45.000.000 | Lulus |
| TC02 | Normal | Biaya Bali, 30 orang, 25 Des 2026 (high season) | Rp57.000.000 | Lulus |
| TC03 | Batas | 20 Des 2026 dan 5 Jan 2027 high season; 6 Jan 2027 bukan | sesuai | Lulus |
| TC04 | Normal | Buat booking Bromo, 10 orang, 1 Mar 2027 | berhasil, ID TRP-003, Rp4.500.000 | Lulus |
| TC05 | Normal | DP Rp0 dari Rp10 juta | BELUM_BAYAR | Lulus |
| TC06 | Normal | DP 20% | DP_KURANG | Lulus |
| TC07 | Batas | DP tepat 30% | DP_VALID | Lulus |
| TC08 | Normal | Bayar penuh | LUNAS | Lulus |
| TC09 | Input tidak valid | Nama pelanggan kosong | ditolak | Lulus |
| TC10 | Data tidak ditemukan | Destinasi "Lombok" | ditolak | Lulus |
| TC11 | Input tidak valid | Tanggal 2027-02-30 | ditolak | Lulus |
| TC12 | Input tidak valid | Peserta -5 | ditolak | Lulus |
| TC13 | Batas | Peserta 51 (maks 50) | ditolak | Lulus |
| TC14 | Data duplikat | Booking sama dengan TRP-002 | ditolak | Lulus |
| TC15 | Normal | Driver D01 pada 5 Feb 2027 | bentrok (tidak tersedia) | Lulus |
| TC16 | Khusus | Booking baru 5 Feb 2027 | otomatis dapat driver D02 | Lulus |
| TC17 | Khusus | Semua driver terisi pada satu tanggal | ditolak | Lulus |
| TC18 | Normal | Status awal TRP-002 | DP_KURANG | Lulus |
| TC19 | Normal | Tambah bayar Rp1 juta ke TRP-002 | DP_VALID (40%) | Lulus |
| TC20 | Input tidak valid | Bayar melebihi sisa tagihan | ditolak | Lulus |
| TC21 | Input tidak valid | Bayar Rp0 atau negatif | ditolak | Lulus |
| TC22 | Khusus | TRP-001 pindah ke 1 Apr 2027 (high season), selisih tidak ditagihkan | laba Rp9 juta menjadi -Rp3 juta | Lulus |
| TC23 | Khusus | Sama seperti TC22, selisih ditagihkan | total Rp57 juta, laba tetap Rp9 juta, selisih Rp12 juta | Lulus |
| TC24 | Batas | Pindah ke tanggal yang sama | ditolak | Lulus |
| TC25 | Input tidak valid | Tanggal baru "besok" | ditolak | Lulus |
| TC26 | Khusus | Pindah ke tanggal saat driver lama sibuk | driver diganti otomatis | Lulus |
| TC27 | Normal | Laporan laba rugi data contoh | 1 terkonfirmasi, 1 menunggu, laba Rp9 juta | Lulus |
| TC28 | Batas | Laporan dengan data kosong | semua nol | Lulus |
| TC29 | Normal | Cetak invoice TRP-001 | memuat ID dan status DP_VALID | Lulus |

## 2. Contoh Hasil Eksekusi

```
[LULUS]  TC01 - Hitung biaya Bali, 30 orang, hari biasa = 45.000.000
...
[LULUS]  TC29 - Invoice memuat ID booking dan status DP_VALID

Ringkasan: 29 lulus, 0 gagal, total 29 test case.
```

### Bukti Pengujian

Berikut merupakan screenshot hasil pengujian otomatis menggunakan perintah `npm test`.

![Bukti hasil pengujian 29 test case](bukti-npm-test.png)

## 3. Pengujian Manual lewat Menu

Contoh skenario yang bisa didemokan lewat `npm start`:
1. Menu 1: buat booking Bromo, 10 orang, 2027-03-01, lalu cek menu 4.
2. Menu 2: bayar TRP-002 sebesar 1000000, status berubah dari DP_KURANG ke DP_VALID.
3. Menu 3: pindahkan TRP-001 ke 2027-04-01 dengan jawaban `n`, lalu lihat laba turun. Ulangi dengan `y`.
4. Menu 5 dan 6: cetak invoice dan lihat laporan laba rugi.
5. Menu 1 dengan destinasi "Lombok" atau tanggal "2027-02-30" untuk menunjukkan validasi.

## 4. Validasi ke Mitra

*(Isi setelah demo ke PT. Teripta Indoplan Malang)*

| Item | Isi |
|------|-----|
| Tanggal demo | |
| Narasumber / penerima demo | |
| Fitur yang didemokan | |
| Masukan dari mitra | |
| Tindak lanjut / perbaikan | |
| Bukti (foto / tanda tangan / pesan konfirmasi) | |