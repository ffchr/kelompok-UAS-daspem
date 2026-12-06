# Desain Logika Solusi

## 1. Pemilihan Struktur Data

| Struktur | Dipakai untuk | Alasan |
|----------|---------------|--------|
| `Array<Booking>` | daftar booking | jumlahnya tidak tetap, perlu dilooping untuk cek driver, duplikat, dan laporan |
| `Array<Destinasi>`, `Array<Driver>` | data master | data tetap yang dicari berdasarkan nama/ID |
| `interface` / Object | satu booking, satu destinasi | satu data punya banyak atribut dengan tipe berbeda |
| `Record<string, number>` | laba per destinasi | kunci = nama destinasi, nilai = laba; mudah diakumulasi |
| `Array<[string,string]>` | periode high season | pasangan tanggal mulai dan selesai |

## 2. Alur Utama Program

```mermaid
flowchart TD
    A([Mulai]) --> B[Tampilkan menu]
    B --> C{Pilihan?}
    C -->|1| D[Buat booking]
    C -->|2| E[Catat pembayaran]
    C -->|3| F[Ubah jadwal]
    C -->|4| G[Daftar booking]
    C -->|5| H[Cetak invoice]
    C -->|6| I[Laporan laba rugi]
    C -->|0| Z([Selesai])
    C -->|lainnya| J[Pesan: pilihan tidak valid]
    D --> B
    E --> B
    F --> B
    G --> B
    H --> B
    I --> B
    J --> B
```

## 3. Flowchart Untuk Booking

```mermaid
flowchart TD
    A([Mulai buatBooking]) --> B[Input pelanggan, destinasi, tanggal, peserta]
    B --> C{validasiInput:<br/>ada error?}
    C -->|Ya| X[Kembalikan daftar error]
    C -->|Tidak| D{Ada driver<br/>tersedia di tanggal itu?}
    D -->|Tidak| Y[Kembalikan error: driver penuh]
    D -->|Ya| E[hitungBiayaPaket & hitungModalPaket]
    E --> F[Buat objek Booking, DP = 0]
    F --> G[Kembalikan booking]
    X --> Z([Selesai])
    Y --> Z
    G --> Z
```

## 4. Flowchart Ubah Jadwal

```mermaid
flowchart TD
    A([Mulai ubahJadwal]) --> B{Tanggal baru valid<br/>dan berbeda?}
    B -->|Tidak| X[Gagal: pesan error]
    B -->|Ya| C{Driver lama<br/>tersedia?}
    C -->|Ya| E[Pakai driver lama]
    C -->|Tidak| D{Ada driver lain?}
    D -->|Tidak| X
    D -->|Ya| F[Pakai driver pengganti]
    E --> G[Hitung total & modal tanggal baru]
    F --> G
    G --> H{Tagihkan selisih<br/>ke pelanggan?}
    H -->|Ya| I[Total tagihan = tarif baru]
    H -->|Tidak| J[Total tagihan tetap, laba turun]
    I --> K[Simpan perubahan, hitung laba sebelum/sesudah]
    J --> K
    K --> Z([Selesai])
    X --> Z
```

## 5. Pseudocode Function Utama

```text
FUNCTION tanggalValid(tanggal)
    JIKA format bukan YYYY-MM-DD MAKA RETURN false
    ubah ke objek tanggal
    RETURN tanggal ada di kalender DAN hasil ubah sama dengan input
END

FUNCTION hitungBiayaPaket(destinasi, tanggal, peserta)
    JIKA isHighSeason(tanggal) MAKA harga = destinasi.hargaHighSeason
    SELAIN ITU harga = destinasi.hargaReguler
    RETURN harga * peserta
END

FUNCTION cekDriverTersedia(driverId, tanggal, daftarBooking, abaikanId)
    UNTUK SETIAP booking DALAM daftarBooking
        JIKA booking.id = abaikanId MAKA lewati
        JIKA booking.driverId = driverId DAN booking.tanggal = tanggal MAKA RETURN false
    RETURN true
END

FUNCTION verifikasiDP(total, dpDibayar)
    JIKA dpDibayar <= 0        MAKA RETURN "BELUM_BAYAR"
    JIKA dpDibayar >= total    MAKA RETURN "LUNAS"
    JIKA dpDibayar >= 30% total MAKA RETURN "DP_VALID"
    RETURN "DP_KURANG"
END

FUNCTION validasiInput(input, daftarBooking)
    error = []
    JIKA pelanggan kosong            MAKA tambah error
    JIKA destinasi tidak ditemukan   MAKA tambah error
    JIKA tanggal tidak valid         MAKA tambah error
    JIKA peserta bukan bilangan bulat > 0 ATAU > 50 MAKA tambah error
    UNTUK SETIAP booking DALAM daftarBooking
        JIKA pelanggan, destinasi, dan tanggal sama MAKA tambah error duplikat
    RETURN error
END

FUNCTION ubahJadwal(booking, tanggalBaru, daftarBooking, tagihkanSelisih)
    labaSebelum = booking.total - booking.modal
    JIKA tanggalBaru tidak valid ATAU sama dengan tanggal lama MAKA RETURN gagal
    driver = driver lama
    JIKA driver lama tidak tersedia
        driver = cariDriverTersedia(tanggalBaru)
        JIKA tidak ada MAKA RETURN gagal
    totalBaru = hitungBiayaPaket(...tanggalBaru...)
    modalBaru = hitungModalPaket(...tanggalBaru...)
    update tanggal, driver, modal
    JIKA tagihkanSelisih MAKA booking.total = totalBaru
    labaSesudah = booking.total - booking.modal
    RETURN berhasil, labaSebelum, labaSesudah
END

FUNCTION hitungLaporanLabaRugi(daftarBooking)
    UNTUK SETIAP booking DALAM daftarBooking
        status = verifikasiDP(...)
        JIKA status = DP_VALID ATAU LUNAS
            tambahkan ke pendapatan, modal, dan laba per destinasi
        SELAIN ITU tambah hitungan booking menunggu
    laba = pendapatan - modal
    RETURN laporan
END
```

## 6. Alasan Desain

- **Function kecil dengan satu tugas**, misalnya validasi terpisah dari perhitungan, supaya mudah diuji dan dijelaskan.
- **Validasi dikumpulkan jadi daftar error**, sehingga pengguna melihat semua kesalahan sekaligus.
- **`abaikanId`** pada pengecekan driver dibuat agar booking yang sedang dipindah tidak dianggap bentrok dengan dirinya sendiri.
- **Opsi `tagihkanSelisih`** menjawab kasus wawancara: perusahaan bisa memilih menagihkan selisih tarif atau menanggungnya, dan program menunjukkan dampaknya pada laba.
- **Laporan hanya menghitung booking dengan DP valid/lunas** agar pendapatan tidak dihitung dari booking yang belum pasti.