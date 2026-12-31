import Link from "next/link";
import { company } from "../lib/content";
import { homeFor } from "../lib/home";
import { href, other, t } from "../lib/i18n";

// Header gelap untuk beranda dan halaman Starlink kapal. Kelasnya ada di pages/home.css.
export default function BarHeader({ lang, route }) {
  const s = t(lang);
  const alt = other(lang);
  // Di luar beranda, tautan bagian diarahkan ke beranda bahasa yang sama.
  const base = route === "home" ? "" : href(lang, "home");

  return (
    <header className="hm-header">
      <div className="hm-wrap hm-header-inner">
        <Link href={href(lang, "home")} className="hm-logo">
          <img src="/gip-mark-light.png" alt="" width={34} height={35} />
          {company.domain}
        </Link>
        <nav className="hm-nav" aria-label={s.nav.mainLabel}>
          {homeFor(lang).nav.map((n) => (
            <a key={n.href} href={`${base}${n.href}`} className="hm-nav-link">
              {n.label}
            </a>
          ))}
          <Link href={href(lang, "about")} className="hm-nav-link">
            {s.nav.about}
          </Link>
          <Link href={href(alt, route)} className="hm-lang" hrefLang={t(alt).htmlLang} lang={t(alt).htmlLang} aria-label={t(alt).label}>
            {t(alt).shortLabel}
          </Link>
          <a href="#contact" className="hm-btn hm-btn-accent hm-btn-small">
            {s.nav.contact}
          </a>
        </nav>
      </div>
    </header>
  );
}
