import {
  DAFTAR_DESTINASI, DAFTAR_DRIVER, PERIODE_HIGH_SEASON, PERSEN_DP_MINIMAL, MAKS_PESERTA,
} from "./data";
import {
  Booking, Destinasi, Driver, HasilBuatBooking, HasilUbahJadwal,
  InputBooking, LaporanLabaRugi, StatusPembayaran,
} from "./types";

export function formatRupiah(angka: number): string {
  return "Rp " + angka.toLocaleString("id-ID");
}

export function tanggalValid(tanggal: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) return false;
  const d = new Date(tanggal + "T00:00:00Z");
  return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === tanggal;
}

export function cariDestinasi(nama: string): Destinasi | undefined {
  for (const d of DAFTAR_DESTINASI) {
    if (d.nama.toLowerCase() === nama.trim().toLowerCase()) return d;
  }
  return undefined;
}

export function cariBooking(id: string, daftarBooking: Booking[]): Booking | undefined {
  for (const b of daftarBooking) {
    if (b.id.toLowerCase() === id.trim().toLowerCase()) return b;
  }
  return undefined;
}

export function isHighSeason(tanggal: string): boolean {
  for (const [mulai, selesai] of PERIODE_HIGH_SEASON) {
    if (tanggal >= mulai && tanggal <= selesai) return true;
  }
  return false;
}

export function hitungBiayaPaket(destinasi: Destinasi, tanggal: string, peserta: number): number {
  const hargaPerOrang = isHighSeason(tanggal) ? destinasi.hargaHighSeason : destinasi.hargaReguler;
  return hargaPerOrang * peserta;
}

export function hitungModalPaket(destinasi: Destinasi, tanggal: string, peserta: number): number {
  const modalPerOrang = isHighSeason(tanggal) ? destinasi.modalHighSeason : destinasi.modalReguler;
  return modalPerOrang * peserta;
}

export function cekDriverTersedia(
  driverId: string, tanggal: string, daftarBooking: Booking[], abaikanId?: string,
): boolean {
  for (const b of daftarBooking) {
    if (b.id === abaikanId) continue;
    if (b.driverId === driverId && b.tanggal === tanggal) return false;
  }
  return true;
}

export function cariDriverTersedia(
  tanggal: string, daftarBooking: Booking[], abaikanId?: string,
): Driver | undefined {
  for (const driver of DAFTAR_DRIVER) {
    if (cekDriverTersedia(driver.id, tanggal, daftarBooking, abaikanId)) return driver;
  }
  return undefined;
}

export function verifikasiDP(totalBiaya: number, dpDibayar: number): StatusPembayaran {
  if (dpDibayar <= 0) return "BELUM_BAYAR";
  if (dpDibayar >= totalBiaya) return "LUNAS";
  if (dpDibayar >= totalBiaya * PERSEN_DP_MINIMAL) return "DP_VALID";
  return "DP_KURANG";
}

export function catatPembayaran(
  booking: Booking, jumlah: number,
): { berhasil: boolean; pesan: string } {
  if (!Number.isFinite(jumlah) || jumlah <= 0) {
    return { berhasil: false, pesan: "Jumlah pembayaran harus lebih dari 0." };
  }
  const sisa = booking.totalBiaya - booking.dpDibayar;
  if (jumlah > sisa) {
    return { berhasil: false, pesan: `Pembayaran melebihi sisa tagihan (${formatRupiah(sisa)}).` };
  }
  booking.dpDibayar += jumlah;
  const status = verifikasiDP(booking.totalBiaya, booking.dpDibayar);
  return { berhasil: true, pesan: `Pembayaran dicatat. Status sekarang: ${status}.` };
}


export function validasiInput(input: InputBooking, daftarBooking: Booking[]): string[] {
  const error: string[] = [];

  if (input.pelanggan.trim() === "") error.push("Nama pelanggan tidak boleh kosong.");

  if (!cariDestinasi(input.destinasi)) {
    error.push(`Destinasi "${input.destinasi}" tidak ditemukan.`);
  }

  if (!tanggalValid(input.tanggal)) {
    error.push("Tanggal tidak valid (gunakan format YYYY-MM-DD, mis. 2027-02-05).");
  }

  if (!Number.isInteger(input.jumlahPeserta) || input.jumlahPeserta <= 0) {
    error.push("Jumlah peserta harus bilangan bulat lebih dari 0.");
  } else if (input.jumlahPeserta > MAKS_PESERTA) {
    error.push(`Jumlah peserta melebihi batas maksimum (${MAKS_PESERTA} orang).`);
  }

  for (const b of daftarBooking) {
    if (
      b.pelanggan.toLowerCase() === input.pelanggan.trim().toLowerCase() &&
      b.destinasi.toLowerCase() === input.destinasi.trim().toLowerCase() &&
      b.tanggal === input.tanggal
    ) {
      error.push(`Booking duplikat: sudah ada ${b.id} dengan data yang sama.`);
      break;
    }
  }

  return error;
}

export function buatIdBooking(daftarBooking: Booking[]): string {
  return "TRP-" + String(daftarBooking.length + 1).padStart(3, "0");
}

export function buatBooking(input: InputBooking, daftarBooking: Booking[]): HasilBuatBooking {
  const pesanError = validasiInput(input, daftarBooking);
  if (pesanError.length > 0) return { berhasil: false, pesanError };

  const destinasi = cariDestinasi(input.destinasi) as Destinasi; // sudah divalidasi di atas
  const driver = cariDriverTersedia(input.tanggal, daftarBooking);
  if (!driver) {
    return { berhasil: false, pesanError: ["Semua driver sudah terjadwal pada tanggal tersebut."] };
  }

  const booking: Booking = {
    id: buatIdBooking(daftarBooking),
    pelanggan: input.pelanggan.trim(),
    destinasi: destinasi.nama,
    tanggal: input.tanggal,
    jumlahPeserta: input.jumlahPeserta,
    driverId: driver.id,
    totalBiaya: hitungBiayaPaket(destinasi, input.tanggal, input.jumlahPeserta),
    modalTotal: hitungModalPaket(destinasi, input.tanggal, input.jumlahPeserta),
    dpDibayar: 0,
  };
  return { berhasil: true, booking, pesanError: [] };
}

export function ubahJadwal(
  booking: Booking, tanggalBaru: string, daftarBooking: Booking[], tagihkanSelisih: boolean,
): HasilUbahJadwal {
  const labaSebelum = booking.totalBiaya - booking.modalTotal;
  const gagal = (pesan: string): HasilUbahJadwal => ({
    berhasil: false, pesan, labaSebelum, labaSesudah: labaSebelum, selisihTagihan: 0,
  });

  if (!tanggalValid(tanggalBaru)) return gagal("Tanggal baru tidak valid.");
  if (tanggalBaru === booking.tanggal) return gagal("Tanggal baru sama dengan tanggal lama.");


  let driverId = booking.driverId;
  if (!cekDriverTersedia(driverId, tanggalBaru, daftarBooking, booking.id)) {
    const pengganti = cariDriverTersedia(tanggalBaru, daftarBooking, booking.id);
    if (!pengganti) return gagal("Tidak ada driver tersedia pada tanggal baru.");
    driverId = pengganti.id;
  }

  const destinasi = cariDestinasi(booking.destinasi) as Destinasi;
  const totalBaru = hitungBiayaPaket(destinasi, tanggalBaru, booking.jumlahPeserta);
  const modalBaru = hitungModalPaket(destinasi, tanggalBaru, booking.jumlahPeserta);
  const selisihTagihan = tagihkanSelisih ? totalBaru - booking.totalBiaya : 0;

  booking.tanggal = tanggalBaru;
  booking.driverId = driverId;
  booking.modalTotal = modalBaru;
  if (tagihkanSelisih) booking.totalBiaya = totalBaru;

  const labaSesudah = booking.totalBiaya - booking.modalTotal;
  return {
    berhasil: true,
    pesan: `Jadwal dipindah ke ${tanggalBaru}. Driver: ${driverId}.`,
    labaSebelum, labaSesudah, selisihTagihan,
  };
}


export function cetakInvoice(booking: Booking): string {
  const status = verifikasiDP(booking.totalBiaya, booking.dpDibayar);
  const sisa = booking.totalBiaya - booking.dpDibayar;
  const garis = "=".repeat(44);
  return [
    garis,
    "        INVOICE - PT. TERIPTA INDOPLAN MALANG",
    garis,
    `No. Booking   : ${booking.id}`,
    `Pelanggan     : ${booking.pelanggan}`,
    `Destinasi     : ${booking.destinasi}`,
    `Tanggal       : ${booking.tanggal}`,
    `Peserta       : ${booking.jumlahPeserta} orang`,
    `Driver        : ${booking.driverId}`,
    "-".repeat(44),
    `Total Biaya   : ${formatRupiah(booking.totalBiaya)}`,
    `Sudah Dibayar : ${formatRupiah(booking.dpDibayar)}`,
    `Sisa Tagihan  : ${formatRupiah(sisa)}`,
    `Status        : ${status}`,
    garis,
  ].join("\n");
}

export function hitungLaporanLabaRugi(daftarBooking: Booking[]): LaporanLabaRugi {
  const laporan: LaporanLabaRugi = {
    jumlahBookingTerkonfirmasi: 0, jumlahBookingMenunggu: 0,
    totalPendapatan: 0, totalModal: 0, laba: 0, labaPerDestinasi: {},
  };

  for (const b of daftarBooking) {
    const status = verifikasiDP(b.totalBiaya, b.dpDibayar);
    if (status === "DP_VALID" || status === "LUNAS") {
      laporan.jumlahBookingTerkonfirmasi++;
      laporan.totalPendapatan += b.totalBiaya;
      laporan.totalModal += b.modalTotal;
      const labaBooking = b.totalBiaya - b.modalTotal;
      laporan.labaPerDestinasi[b.destinasi] = (laporan.labaPerDestinasi[b.destinasi] ?? 0) + labaBooking;
    } else {
      laporan.jumlahBookingMenunggu++;
    }
  }
  laporan.laba = laporan.totalPendapatan - laporan.totalModal;
  return laporan;
}