# Analisis Kebutuhan – PT. Teripta Indoplan Malang

## 1. Ringkasan Hasil Observasi / Wawancara

Survei dilakukan secara langsung (onsite) ke PT. Teripta Indoplan Malang, perusahaan biro perjalanan wisata, sewa kendaraan, dan event planner di Singosari, Malang. Ringkasan jawaban narasumber:

| No | Topik | Temuan |
|----|-------|--------|
| 1 | Profil | Berdiri 2022 untuk melayani kebutuhan event perusahaan dengan badan hukum. Layanan: rental, outbound, wisata, studi banding. |
| 2 | Alur layanan | Pelanggan menghubungi atau datang langsung, lalu kebutuhan dijelaskan (tujuan, kendaraan, konsumsi) dan disiapkan oleh perusahaan. |
| 3 | Kendala | Pelanggan sering minta pindah tanggal. Contoh: booking 30 kamar hotel standar di Bali tanggal 5 dipindah ke tanggal 15 yang tersedia hanya kamar superior. Risikonya perusahaan harus mencari hotel setara atau menerima keuntungan berkurang. |
| 4 | Pengelolaan data | Manual lewat Excel; invoice dimasukkan dalam satu folder. |
| 5 | Pengembangan | Mitra ingin dokumentasi kegiatan lewat media sosial. |

*(Lampiran foto kegiatan onsite ada pada Laporan Proyek Akhir Mitra Teripta.)*

## 2. Problem Statement

> Pengelolaan pemesanan tour di PT. Teripta Indoplan Malang masih dilakukan manual melalui Excel. Perhitungan biaya paket, penjadwalan driver, verifikasi DP, pembuatan invoice, dan laporan laba rugi dikerjakan satu per satu sehingga rawan salah hitung dan bentrok jadwal, terutama ketika pelanggan memindahkan tanggal keberangkatan dan tarif berubah.

**Tujuan solusi:** membuat program CLI TypeScript yang mengotomatiskan proses tersebut dengan logika yang jelas dan dapat diuji.

## 3. Kebutuhan Sistem

### Input
| Input | Keterangan |
|-------|------------|
| Nama pelanggan | teks, tidak boleh kosong |
| Destinasi | harus ada di daftar destinasi |
| Tanggal keberangkatan | format `YYYY-MM-DD`, tanggal harus nyata |
| Jumlah peserta | bilangan bulat 1–50 |
| Nominal pembayaran | angka > 0 dan tidak melebihi sisa tagihan |
| ID booking & tanggal baru | untuk ubah jadwal / cetak invoice |
| Pilihan kebijakan | selisih tarif ditagihkan ke pelanggan atau tidak (y/n) |

### Proses
1. Validasi input (kosong, tidak ditemukan, format salah, di luar batas, duplikat).
2. Kalkulasi biaya paket = harga per orang (reguler/high season) × jumlah peserta; modal dihitung dengan cara yang sama.
3. Penjadwalan driver: pilih driver yang tidak punya booking di tanggal yang sama.
4. Verifikasi DP: DP valid jika minimal 30% dari total; lunas jika sama dengan total.
5. Ubah jadwal: cek driver, hitung ulang biaya/modal, hitung dampak terhadap laba.
6. Rekap laporan laba rugi dari booking yang DP-nya sudah valid atau lunas.

### Output
- Pesan konfirmasi / pesan error yang jelas
- Invoice (ID, pelanggan, destinasi, tanggal, peserta, driver, total, dibayar, sisa, status)
- Laporan laba rugi: pendapatan, modal, laba, dan laba per destinasi

## 4. Batasan Masalah

1. Program berbasis CLI (Terminal), tanpa GUI/web dan tanpa database; data tersimpan di memori selama program berjalan.
2. Cakupan layanan: paket tour/perjalanan (destinasi, peserta, driver). Sewa kendaraan lepas dan event planner tidak dimodelkan.
3. Satu booking = satu destinasi, satu tanggal, satu driver; maksimal 50 peserta.
4. Tarif hanya dibedakan reguler dan high season (berdasarkan daftar periode di `data.ts`).
5. DP minimal 30% dari total biaya (dapat diubah di `PERSEN_DP_MINIMAL`).
6. Dua booking dianggap duplikat jika pelanggan, destinasi, dan tanggalnya sama.
7. Konten media sosial (kebutuhan no. 5 wawancara) di luar cakupan program ini.
8. Harga dan data driver pada program adalah data contoh yang harus disesuaikan dengan data mitra.
