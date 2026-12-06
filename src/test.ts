import { DATA_CONTOH } from "./data";
import { Booking } from "./types";
import {
  buatBooking, catatPembayaran, cekDriverTersedia, cariDestinasi, cetakInvoice,
  hitungBiayaPaket, hitungLaporanLabaRugi, isHighSeason, tanggalValid, ubahJadwal, verifikasiDP,
} from "./functions";

let lulus = 0;
let gagal = 0;

function uji(kode: string, deskripsi: string, kondisi: boolean): void {
  if (kondisi) { lulus++; console.log(`[LULUS]  ${kode} - ${deskripsi}`); }
  else { gagal++; console.log(`[GAGAL]  ${kode} - ${deskripsi}`); }
}

const salin = (): Booking[] => DATA_CONTOH.map((b) => ({ ...b }));
const bali = cariDestinasi("Bali")!;

uji("TC01", "Hitung biaya Bali, 30 orang, hari biasa = 45.000.000", hitungBiayaPaket(bali, "2027-02-05", 30) === 45000000);
uji("TC02", "Hitung biaya Bali, 30 orang, high season = 57.000.000", hitungBiayaPaket(bali, "2026-12-25", 30) === 57000000);
uji("TC03", "Batas awal & akhir high season dihitung", isHighSeason("2026-12-20") && isHighSeason("2027-01-05") && !isHighSeason("2027-01-06"));

{
  const daftar = salin();
  const h = buatBooking({ pelanggan: "CV Maju", destinasi: "Bromo", tanggal: "2027-03-01", jumlahPeserta: 10 }, daftar);
  uji("TC04", "Booking valid berhasil, ID = TRP-003, total 4.500.000", h.berhasil && h.booking?.id === "TRP-003" && h.booking?.totalBiaya === 4500000);
}
uji("TC05", "DP 0 -> BELUM_BAYAR", verifikasiDP(10000000, 0) === "BELUM_BAYAR");
uji("TC06", "DP 20% -> DP_KURANG", verifikasiDP(10000000, 2000000) === "DP_KURANG");
uji("TC07", "DP tepat 30% -> DP_VALID (batas)", verifikasiDP(10000000, 3000000) === "DP_VALID");
uji("TC08", "Bayar penuh -> LUNAS", verifikasiDP(10000000, 10000000) === "LUNAS");

{
  const daftar = salin();
  const h1 = buatBooking({ pelanggan: "", destinasi: "Bromo", tanggal: "2027-03-01", jumlahPeserta: 10 }, daftar);
  uji("TC09", "Nama pelanggan kosong ditolak", !h1.berhasil);
  const h2 = buatBooking({ pelanggan: "A", destinasi: "Lombok", tanggal: "2027-03-01", jumlahPeserta: 10 }, daftar);
  uji("TC10", "Destinasi tidak ditemukan ditolak", !h2.berhasil);
  const h3 = buatBooking({ pelanggan: "A", destinasi: "Bromo", tanggal: "2027-02-30", jumlahPeserta: 10 }, daftar);
  uji("TC11", "Tanggal tidak ada (30 Februari) ditolak", !h3.berhasil && !tanggalValid("2027-02-30"));
  const h4 = buatBooking({ pelanggan: "A", destinasi: "Bromo", tanggal: "2027-03-01", jumlahPeserta: -5 }, daftar);
  uji("TC12", "Jumlah peserta negatif ditolak", !h4.berhasil);
  const h5 = buatBooking({ pelanggan: "A", destinasi: "Bromo", tanggal: "2027-03-01", jumlahPeserta: 51 }, daftar);
  uji("TC13", "Peserta melebihi batas 50 ditolak", !h5.berhasil);
}

{
  const daftar = salin();
  const h = buatBooking({ pelanggan: "PT Teripta Sejahtera", destinasi: "Outbound Batu", tanggal: "2027-02-12", jumlahPeserta: 20 }, daftar);
  uji("TC14", "Booking dengan pelanggan, destinasi, dan tanggal sama ditolak", !h.berhasil);
}

{
  const daftar = salin();
  uji("TC15", "Driver D01 bentrok pada 2027-02-05", !cekDriverTersedia("D01", "2027-02-05", daftar));
  const h = buatBooking({ pelanggan: "CV Baru", destinasi: "Bromo", tanggal: "2027-02-05", jumlahPeserta: 5 }, daftar);
  uji("TC16", "Booking di tanggal bentrok otomatis dapat driver lain (D02)", h.berhasil && h.booking?.driverId === "D02");
}
{
  const daftar = salin();
  daftar.push({ ...DATA_CONTOH[0], id: "X1", driverId: "D02", tanggal: "2027-05-01" });
  daftar.push({ ...DATA_CONTOH[0], id: "X2", driverId: "D03", tanggal: "2027-05-01" });
  daftar.push({ ...DATA_CONTOH[0], id: "X3", driverId: "D01", tanggal: "2027-05-01" });
  const h = buatBooking({ pelanggan: "CV Baru", destinasi: "Bromo", tanggal: "2027-05-01", jumlahPeserta: 5 }, daftar);
  uji("TC17", "Semua driver penuh -> booking ditolak", !h.berhasil);
}

{
  const b = salin()[1]; // total 5.000.000, DP 1.000.000 (kurang)
  uji("TC18", "Booking TRP-002 awalnya DP_KURANG", verifikasiDP(b.totalBiaya, b.dpDibayar) === "DP_KURANG");
  const r = catatPembayaran(b, 1000000);
  uji("TC19", "Tambah bayar 1 juta -> DP_VALID (40%)", r.berhasil && verifikasiDP(b.totalBiaya, b.dpDibayar) === "DP_VALID");
  uji("TC20", "Pembayaran melebihi sisa ditolak", !catatPembayaran(b, 99000000).berhasil);
  uji("TC21", "Pembayaran 0 / negatif ditolak", !catatPembayaran(b, 0).berhasil && !catatPembayaran(b, -1).berhasil);
}

{
  const daftar = salin();
  const b = daftar[0]; // Bali, 30 org, 5 Feb (reguler): total 45jt, modal 36jt, laba 9jt
  const r = ubahJadwal(b, "2027-04-01", daftar, false); // pindah ke high season, harga lama dipertahankan
  uji("TC22", "Pindah ke high season tanpa tagih selisih -> laba turun (9jt -> -3jt)", r.berhasil && r.labaSebelum === 9000000 && r.labaSesudah === -3000000);
}
{
  const daftar = salin();
  const b = daftar[0];
  const r = ubahJadwal(b, "2027-04-01", daftar, true); // selisih ditagihkan
  uji("TC23", "Pindah ke high season + tagih selisih -> total 57jt, laba 9jt, selisih 12jt", r.berhasil && b.totalBiaya === 57000000 && r.labaSesudah === 9000000 && r.selisihTagihan === 12000000);
}
{
  const daftar = salin();
  const b = daftar[0];
  uji("TC24", "Ubah jadwal ke tanggal yang sama ditolak", !ubahJadwal(b, b.tanggal, daftar, true).berhasil);
  uji("TC25", "Ubah jadwal ke tanggal tidak valid ditolak", !ubahJadwal(b, "besok", daftar, true).berhasil);
}
{
  const daftar = salin();
  const b = daftar[0]; // driver D01
  daftar.push({ ...DATA_CONTOH[1], id: "X1", driverId: "D01", tanggal: "2027-03-15" }); // D01 sibuk 15 Mar
  const r = ubahJadwal(b, "2027-03-15", daftar, true);
  uji("TC26", "Pindah ke tanggal driver lama sibuk -> driver diganti otomatis", r.berhasil && b.driverId !== "D01");
}

{
  const l = hitungLaporanLabaRugi(salin());
  uji("TC27", "Laporan: hanya TRP-001 terkonfirmasi, laba 9.000.000, 1 menunggu",
    l.jumlahBookingTerkonfirmasi === 1 && l.jumlahBookingMenunggu === 1 && l.laba === 9000000 && l.labaPerDestinasi["Bali"] === 9000000);
  const kosong = hitungLaporanLabaRugi([]);
  uji("TC28", "Laporan dengan data kosong -> semua nol", kosong.laba === 0 && kosong.jumlahBookingTerkonfirmasi === 0);
  const inv = cetakInvoice(salin()[0]);
  uji("TC29", "Invoice memuat ID booking dan status DP_VALID", inv.includes("TRP-001") && inv.includes("DP_VALID"));
}

console.log(`\nRingkasan: ${lulus} lulus, ${gagal} gagal, total ${lulus + gagal} test case.`);
if (gagal > 0) process.exit(1);