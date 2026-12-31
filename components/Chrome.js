import Link from "next/link";
import { company, offices } from "../lib/content";
import { href, other, t } from "../lib/i18n";

export function LogoMark() {
  return <img src="/gip-mark.jpg" alt="Logo GIP" className="logo-mark-img" width={30} height={30} />;
}

export function waLink(text) {
  return `https://wa.me/${company.waNumber}?text=${encodeURIComponent(text)}`;
}

// Pengalih bahasa. Menautkan ke halaman setara di bahasa lain, bukan ke beranda,
// supaya pembaca tidak kehilangan posisinya saat berpindah bahasa.
export function LangToggle({ lang, route }) {
  const alt = other(lang);

  return (
    <div className="lang-toggle" role="group" aria-label={lang === "id" ? "Pilih bahasa" : "Choose language"}>
      <span className="lang-current" aria-current="true">
        {t(lang).shortLabel}
      </span>
      <Link href={href(alt, route)} className="lang-alt" hrefLang={t(alt).htmlLang} title={t(lang).switchTo}>
        {t(alt).shortLabel}
      </Link>
    </div>
  );
}

export function Header({ lang = "id", route = "home" }) {
  const s = t(lang);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href={href(lang, "home")} className="logo">
          <LogoMark />
          <span>{company.domain}</span>
        </Link>

        <div className="header-right">
          <nav className="nav" aria-label={s.nav.mainLabel}>
            <Link href={href(lang, "about")} className="nav-hide">
              {s.nav.about}
            </Link>
            <Link href={href(lang, "contact")} className="nav-cta">
              {s.nav.contact}
            </Link>
          </nav>

          <LangToggle lang={lang} route={route} />
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang = "id" }) {
  const s = t(lang);

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ marginBottom: 12 }}>
              <LogoMark />
              <span>{company.domain}</span>
            </div>
            <p style={{ color: "var(--ink-soft)", maxWidth: "34ch" }}>{s.footer.blurb}</p>
          </div>

          <div>
            <h4>{s.footer.services}</h4>
            <ul>
              {s.footer.serviceList.map((name, i) => (
                // Butir pertama, kapal, punya halaman sendiri.
                <li key={name}>{i === 0 ? <Link href={href(lang, "maritime")}>{name}</Link> : name}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4>{s.footer.company}</h4>
            <ul>
              <li>
                <Link href={href(lang, "about")}>{s.footer.about}</Link>
              </li>
              <li>
                <Link href={href(lang, "legal")}>{s.footer.legal}</Link>
              </li>
              <li>
                <Link href={href(lang, "contact")}>{s.footer.contactLink}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>{s.footer.contact}</h4>
            <ul>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li>
                <a href={`tel:${company.phoneIntl}`}>{company.phone}</a>
              </li>
              <li>
                <a href={waLink(s.form.generalGreeting)} target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-offices">
          <h4>{s.footer.offices}</h4>
          <div className="footer-offices-grid">
            {offices.map((o) => (
              <div key={o.city}>
                <div className="office-city">{o.city}</div>
                <p>{o.addr}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {company.name}. {s.footer.rights}
          </span>
        </div>
      </div>
    </footer>
  );
}
