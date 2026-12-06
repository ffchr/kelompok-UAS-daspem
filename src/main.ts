import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { DATA_CONTOH, DAFTAR_DESTINASI } from "./data";
import { Booking } from "./types";
import {
  buatBooking, cariBooking, catatPembayaran, cetakInvoice, formatRupiah,
  hitungLaporanLabaRugi, ubahJadwal, verifikasiDP,
} from "./functions";

const rl = readline.createInterface({ input, output });
const daftarBooking: Booking[] = DATA_CONTOH.map((b) => ({ ...b })); // salinan data contoh

function tampilMenu(): void {
  console.log("\n=== SISTEM OPERASIONAL PT. TERIPTA INDOPLAN MALANG ===");
  console.log("1. Buat booking baru");
  console.log("2. Catat pembayaran (DP / pelunasan)");
  console.log("3. Ubah jadwal booking");
  console.log("4. Lihat daftar booking");
  console.log("5. Cetak invoice");
  console.log("6. Laporan laba rugi");
  console.log("0. Keluar");
}

async function menuBuatBooking(): Promise<void> {
  console.log("\nDestinasi tersedia: " + DAFTAR_DESTINASI.map((d) => d.nama).join(", "));
  const pelanggan = await rl.question("Nama pelanggan : ");
  const destinasi = await rl.question("Destinasi      : ");
  const tanggal = await rl.question("Tanggal (YYYY-MM-DD): ");
  const peserta = Number(await rl.question("Jumlah peserta : "));

  const hasil = buatBooking({ pelanggan, destinasi, tanggal, jumlahPeserta: peserta }, daftarBooking);
  if (!hasil.berhasil || !hasil.booking) {
    console.log("\nBooking GAGAL:");
    hasil.pesanError.forEach((e) => console.log(" - " + e));
    return;
  }
  daftarBooking.push(hasil.booking);
  console.log(`\nBooking berhasil dibuat: ${hasil.booking.id}`);
  console.log(`Total biaya: ${formatRupiah(hasil.booking.totalBiaya)} | Driver: ${hasil.booking.driverId}`);
}

async function menuPembayaran(): Promise<void> {
  const id = await rl.question("ID booking : ");
  const booking = cariBooking(id, daftarBooking);
  if (!booking) { console.log("Booking tidak ditemukan."); return; }
  const jumlah = Number(await rl.question("Jumlah pembayaran (Rp): "));
  console.log(catatPembayaran(booking, jumlah).pesan);
}

async function menuUbahJadwal(): Promise<void> {
  const id = await rl.question("ID booking : ");
  const booking = cariBooking(id, daftarBooking);
  if (!booking) { console.log("Booking tidak ditemukan."); return; }
  const tanggalBaru = await rl.question("Tanggal baru (YYYY-MM-DD): ");
  const jawab = await rl.question("Tagihkan selisih tarif ke pelanggan? (y/n): ");
  const hasil = ubahJadwal(booking, tanggalBaru, daftarBooking, jawab.trim().toLowerCase() === "y");
  console.log(hasil.pesan);
  if (hasil.berhasil) {
    console.log(`Laba sebelum : ${formatRupiah(hasil.labaSebelum)}`);
    console.log(`Laba sesudah : ${formatRupiah(hasil.labaSesudah)}`);
    console.log(`Selisih tagihan ke pelanggan: ${formatRupiah(hasil.selisihTagihan)}`);
  }
}

function menuDaftarBooking(): void {
  if (daftarBooking.length === 0) { console.log("Belum ada booking."); return; }
  console.log("\nID       | Pelanggan                      | Destinasi       | Tanggal    | Status");
  for (const b of daftarBooking) {
    const status = verifikasiDP(b.totalBiaya, b.dpDibayar);
    console.log(`${b.id} | ${b.pelanggan.padEnd(30)} | ${b.destinasi.padEnd(15)} | ${b.tanggal} | ${status}`);
  }
}

async function menuInvoice(): Promise<void> {
  const id = await rl.question("ID booking : ");
  const booking = cariBooking(id, daftarBooking);
  console.log(booking ? "\n" + cetakInvoice(booking) : "Booking tidak ditemukan.");
}

function menuLaporan(): void {
  const l = hitungLaporanLabaRugi(daftarBooking);
  console.log("\n=== LAPORAN LABA RUGI TOUR ===");
  console.log(`Booking terkonfirmasi (DP valid/lunas): ${l.jumlahBookingTerkonfirmasi}`);
  console.log(`Booking menunggu DP                   : ${l.jumlahBookingMenunggu}`);
  console.log(`Total pendapatan : ${formatRupiah(l.totalPendapatan)}`);
  console.log(`Total modal      : ${formatRupiah(l.totalModal)}`);
  console.log(`LABA             : ${formatRupiah(l.laba)}`);
  console.log("Laba per destinasi:");
  for (const nama in l.labaPerDestinasi) {
    console.log(` - ${nama}: ${formatRupiah(l.labaPerDestinasi[nama])}`);
  }
}

async function main(): Promise<void> {
  let jalan = true;
  while (jalan) {
    tampilMenu();
    const pilihan = (await rl.question("Pilih menu: ")).trim();
    switch (pilihan) {
      case "1": await menuBuatBooking(); break;
      case "2": await menuPembayaran(); break;
      case "3": await menuUbahJadwal(); break;
      case "4": menuDaftarBooking(); break;
      case "5": await menuInvoice(); break;
      case "6": menuLaporan(); break;
      case "0": jalan = false; break;
      default: console.log("Pilihan tidak valid, coba lagi.");
    }
  }
  console.log("Terima kasih.");
  rl.close();
}

main();
