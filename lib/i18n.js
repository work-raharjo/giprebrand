import { images } from "./content";
import { strings } from "./strings";

// Vercel mengalihkan gip.co.id ke www, jadi alamat resmi harus memakai www.
export const SITE = "https://www.gip.co.id";
export const locales = ["id", "en"];
export const defaultLocale = "id";

export function other(lang) {
  return lang === "en" ? "id" : "en";
}

// Resolusi bahasa. Bahasa tidak dikenal jatuh ke default, bukan melempar galat,
// supaya rute yang salah ketik tetap merender sesuatu.
export function t(lang) {
  return strings[lang] || strings[defaultLocale];
}

// Tautan internal. Seluruh komponen memakai ini, jangan menulis href literal,
// karena rute Inggris punya awalan /en dan sebagian slug berbeda.
export function href(lang, routeKey) {
  return t(lang).routes[routeKey] || t(lang).routes.home;
}

// Gambar dengan alt sesuai bahasa.
export function img(lang, key) {
  return { ...images[key], alt: t(lang).imagesAlt[key] };
}

// Metadata per halaman, lengkap dengan canonical, hreflang, dan gambar pratinjau.
export function pageMetadata(lang, routeKey) {
  const s = t(lang);
  const { title, description } = s.meta[routeKey];
  const path = href(lang, routeKey);
  const image = { url: `/og/gip-${lang}.jpg`, width: 1200, height: 630, alt: title };

  return {
    title,
    description,
    alternates: { canonical: path, languages: languagePaths(routeKey) },
    // Legalitas sengaja tidak diindeks sampai ditinjau penasihat hukum.
    robots: routeKey === "legal" ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      locale: s.ogLocale,
      url: path,
      siteName: "GIP",
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// Pasangan bahasa untuk hreflang. Bahasa lain diarahkan ke versi Inggris.
export function languagePaths(routeKey) {
  return {
    [t("id").htmlLang]: href("id", routeKey),
    [t("en").htmlLang]: href("en", routeKey),
    "x-default": href("en", routeKey),
  };
}
