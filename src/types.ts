export type StatusPembayaran = "BELUM_BAYAR" | "DP_KURANG" | "DP_VALID" | "LUNAS";

export interface Destinasi {
  nama: string;
  hargaReguler: number;
  hargaHighSeason: number;
  modalReguler: number;
  modalHighSeason: number;
}

export interface Driver {
  id: string;
  nama: string;
}

export interface Booking {
  id: string;
  pelanggan: string;
  destinasi: string;
  tanggal: string;
  jumlahPeserta: number;
  driverId: string;
  totalBiaya: number;
  modalTotal: number;
  dpDibayar: number;
}

export interface InputBooking {
  pelanggan: string;
  destinasi: string;
  tanggal: string;
  jumlahPeserta: number;
}

export interface HasilBuatBooking {
  berhasil: boolean;
  booking?: Booking;
  pesanError: string[];
}

export interface HasilUbahJadwal {
  berhasil: boolean;
  pesan: string;
  labaSebelum: number;
  labaSesudah: number;
  selisihTagihan: number;
}

export interface LaporanLabaRugi {
  jumlahBookingTerkonfirmasi: number;
  jumlahBookingMenunggu: number;
  totalPendapatan: number;
  totalModal: number;
  laba: number;
  labaPerDestinasi: Record<string, number>;
}