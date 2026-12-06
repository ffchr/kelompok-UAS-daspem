# Sistem Operasional PT. Teripta Indoplan Malang (CLI TypeScript)

Proyek UAS Project Based Learning – Dasar Pemrograman, Kelas TRPL.

## Identitas Kelompok

| No | Nama | NIM |
|----|------|-----|
| 1 | Arkana Favian Kholili | 264140807111012 |
| 2 | Maulana Alif Fachrizy | 264140807111029 |
| 3 | Sultan Rassya Wicaksana | 264140807111027 |

## Profil Mitra

- **Nama:** PT. Teripta Indoplan Malang
- **Alamat:** Jl. Perum Karanglo Inside Blok D2, Banjararum, Singosari, Malang, Jawa Timur
- **Bidang usaha:** Biro perjalanan wisata (tour wisata, outbound, studi banding), sewa kendaraan, dan event planner
- **Berdiri:** 2022 (berbadan hukum, SK Kemenkumham AHU-051985.AH.01.30 Tahun 2023 / NIB 79121)
- **Klien:** perusahaan, perbankan, dan lembaga pendidikan tinggi (mis. fakultas di Universitas Brawijaya)

## Permasalahan

Hasil survei onsite dan wawancara menunjukkan:

1. Data pelanggan, pemesanan, dan pembayaran dikelola **manual lewat Excel**, invoice disimpan dalam satu folder.
2. Saat pelanggan **memindahkan tanggal** (contoh: booking 30 kamar hotel di Bali), biaya harus dihitung ulang dan bisa menurunkan keuntungan perusahaan.
3. Kebutuhan proses yang masih dikerjakan manual: kalkulasi biaya paket, penjadwalan driver, dan verifikasi DP.
4. Kebutuhan output: invoice dan laporan laba rugi tour.

## Solusi yang Dikembangkan

Program CLI (Terminal) berbasis TypeScript dengan fitur:

| Menu | Fitur | Function utama |
|------|-------|----------------|
| 1 | Buat booking (validasi input, hitung biaya, otomatis pilih driver) | `buatBooking`, `validasiInput`, `hitungBiayaPaket`, `cariDriverTersedia` |
| 2 | Catat pembayaran & verifikasi DP (minimal 30%) | `catatPembayaran`, `verifikasiDP` |
| 3 | Ubah jadwal + hitung ulang biaya/laba | `ubahJadwal` |
| 4 | Lihat daftar booking | – |
| 5 | Cetak invoice | `cetakInvoice` |
| 6 | Laporan laba rugi (total & per destinasi) | `hitungLaporanLabaRugi` |

> **Catatan:** harga, modal, nama driver, dan periode high season di `src/data.ts` adalah **data contoh**. Ganti dengan data asli dari mitra.

## Cara Menjalankan

Prasyarat: [Node.js](https://nodejs.org) (versi 18 ke atas) dan Visual Studio Code.

```bash
# 1. Clone repository
git clone <URL-REPOSITORY-KELOMPOK>
cd teripta-booking-cli

# 2. Install dependensi
npm install

# 3. Jalankan program
npm start

# 4. Jalankan pengujian (29 test case)
npm test

# 5. (opsional) Cek tipe TypeScript
npm run build
```

## Struktur Folder

```
src/
  types.ts       interface & tipe data
  data.ts        data master (destinasi, driver, high season) & data contoh
  functions.ts   seluruh logika program (function)
  main.ts        menu CLI
  test.ts        pengujian
docs/
  01-analisis-kebutuhan.md
  02-desain-logika.md
  03-pengujian.md
  04-panduan-kelompok.md
```