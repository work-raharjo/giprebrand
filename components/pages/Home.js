import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./home.css";
import Link from "next/link";
import { Footer, waLink } from "../Chrome";
import GenScene from "../GenScene";
import HtmlLang from "../HtmlLang";
import IndustryTabs from "../IndustryTabs";
import LeadForm from "../LeadForm";
import MastScene from "../MastScene";
import StickyChat from "../StickyChat";
import { clients, company, images } from "../../lib/content";
import { home } from "../../lib/home";
import { href, t } from "../../lib/i18n";

const LANG = "en";

export default function Home() {
  const s = t(LANG);
  const { hero, kit, mast, industries, story, how, contact } = home;
  const items = industries.items.map(({ image, src, ...rest }) => ({
    ...rest,
    src: src || images[image].src,
    href: "#contact",
  }));

  return (
    <div className="hm">
      <HtmlLang lang={LANG} />

      <header className="hm-header">
        <div className="hm-wrap hm-header-inner">
          <Link href={href(LANG, "home")} className="hm-logo">
            <img src="/gip-mark-light.png" alt="" width={34} height={35} />
            {company.domain}
          </Link>
          <nav className="hm-nav" aria-label={s.nav.mainLabel}>
            {home.nav.map((n) => (
              <a key={n.href} href={n.href} className="hm-nav-link">
                {n.label}
              </a>
            ))}
            <Link href={href(LANG, "about")} className="hm-nav-link">
              {s.nav.about}
            </Link>
            <a href="#contact" className="hm-btn hm-btn-accent hm-btn-small">
              {s.nav.contact}
            </a>
          </nav>
        </div>
      </header>

      <main id="konten">
        <section className="hm-hero">
          <div className="hm-hero-text">
            <h1>
              {hero.title[0]} <br />
              {hero.title[1]}
            </h1>
            <p>{hero.sub}</p>
            <div className="hm-actions">
              <a className="hm-btn hm-btn-accent" href="#contact">
                {hero.ctaPrimary}
              </a>
              <a className="hm-btn hm-btn-ghost" href="#story">
                {hero.ctaSecondary}
              </a>
            </div>
          </div>
          <figure className="hm-hero-kit">
            <img src="/home/terminal.webp" alt={hero.imageAlt} width={960} height={188} fetchPriority="high" />
            <figcaption>{hero.caption}</figcaption>
          </figure>
        </section>

        <GenScene {...kit} />

        <MastScene title={mast.title} steps={mast.steps} alt={mast.alt} />

        <section className="hm-clients" aria-label={s.home.clientsLabel}>
          <div className="hm-wrap hm-clients-inner">
            <p>{home.clientsLabel}</p>
            <div className="hm-logos">
              {clients.map((c) => (
                <img key={c.name} src={c.src} alt={c.name} />
              ))}
            </div>
          </div>
        </section>

        <section className="hm-section" id="industries">
          <div className="hm-wrap">
            <h2>{industries.title}</h2>
            <p className="hm-sub">{industries.sub}</p>
            <IndustryTabs items={items} label={industries.title} />
          </div>
        </section>

        <section className="hm-section hm-story" id="story">
          <div className="hm-wrap">
            <div className="hm-split">
              <h2>{story.title}</h2>
              <div className="hm-story-body">
                {story.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div className="hm-facts">
              {story.facts.map((f) => (
                <div key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="hm-section hm-white" id="how">
          <div className="hm-wrap hm-split">
            <div>
              <h2>{how.title}</h2>
              <p className="hm-sub">{how.sub}</p>
            </div>
            <ol className="hm-steps">
              {how.steps.map((step, i) => (
                <li key={step.title}>
                  <h3>
                    {i + 1}. {step.title}
                  </h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="hm-section" id="contact">
          <div className="hm-wrap hm-split">
            <div>
              <h2>{contact.title}</h2>
              <p className="hm-sub">{contact.sub}</p>
              <p className="hm-direct">
                {contact.hurry}{" "}
                <a className="hm-link" href={waLink(s.form.generalGreeting)} target="_blank" rel="noopener">
                  {contact.chat}
                </a>
              </p>
              <p>
                <a className="hm-link" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </p>
            </div>
            <LeadForm
              fields={contact.fields}
              note={contact.note}
              ctaLabel={contact.cta}
              copy={{
                required: s.form.required,
                contactLabel: s.form.contactLabel,
                contactPlaceholder: s.form.contactPlaceholder,
                contactKey: s.form.contactKey,
                sent: s.form.sent,
                greetingLine: contact.greeting,
              }}
            />
          </div>
        </section>
      </main>

      <Footer lang={LANG} />
      <StickyChat lang={LANG} />
    </div>
  );
}
