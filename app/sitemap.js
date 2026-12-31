import { SITE, href, languagePaths, locales } from "../lib/i18n";

// Legalitas tidak dimasukkan: halaman itu noindex sampai ditinjau penasihat hukum.
const ROUTES = ["home", "maritime", "about", "contact"];

const full = (path) => new URL(path, SITE).href;

export default function sitemap() {
  return ROUTES.flatMap((route) => {
    const languages = Object.fromEntries(Object.entries(languagePaths(route)).map(([code, path]) => [code, full(path)]));
    return locales.map((lang) => ({
      url: full(href(lang, route)),
      lastModified: new Date(),
      alternates: { languages },
    }));
  });
}
