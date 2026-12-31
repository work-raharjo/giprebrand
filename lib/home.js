import { home as en } from "./home.en";
import { home as id } from "./home.id";

// Isi beranda per bahasa. Struktur kedua berkas harus identik.
export function homeFor(lang) {
  return lang === "id" ? id : en;
}
