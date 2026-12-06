import { Booking, Destinasi, Driver } from "./types";

export const DAFTAR_DESTINASI: Destinasi[] = [
  { nama: "Bali",                 hargaReguler: 1500000, hargaHighSeason: 1900000, modalReguler: 1200000, modalHighSeason: 1600000 },
  { nama: "Bromo",                hargaReguler: 450000,  hargaHighSeason: 550000,  modalReguler: 350000,  modalHighSeason: 440000 },
  { nama: "Outbound Batu",        hargaReguler: 250000,  hargaHighSeason: 300000,  modalReguler: 180000,  modalHighSeason: 220000 },
  { nama: "Studi Banding Jakarta", hargaReguler: 900000,  hargaHighSeason: 1100000, modalReguler: 700000,  modalHighSeason: 900000 },
];

export const DAFTAR_DRIVER: Driver[] = [
  { id: "D01", nama: "Pak Anton" },
  { id: "D02", nama: "Pak Budi" },
  { id: "D03", nama: "Pak Candra" },
];

export const PERIODE_HIGH_SEASON: [string, string][] = [
  ["2026-12-20", "2027-01-05"],
  ["2027-03-28", "2027-04-10"],
  ["2027-06-20", "2027-07-20"],
];

export const PERSEN_DP_MINIMAL = 0.3;
export const MAKS_PESERTA = 50;

export const DATA_CONTOH: Booking[] = [
  {
    id: "TRP-001", pelanggan: "Fakultas Ilmu Administrasi UB", destinasi: "Bali",
    tanggal: "2027-02-05", jumlahPeserta: 30, driverId: "D01",
    totalBiaya: 45000000, modalTotal: 36000000, dpDibayar: 15000000,
  },
  {
    id: "TRP-002", pelanggan: "PT Teripta Sejahtera", destinasi: "Outbound Batu",
    tanggal: "2027-02-12", jumlahPeserta: 20, driverId: "D02",
    totalBiaya: 5000000, modalTotal: 3600000, dpDibayar: 1000000,
  },
];
