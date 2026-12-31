import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./home.css";
import Link from "next/link";
import BarHeader from "../BarHeader";
import { Footer } from "../Chrome";
import ContactSection from "../ContactSection";
import { JsonLd, ORG_ID } from "../RootShell";
import StickyChat from "../StickyChat";
import { images } from "../../lib/content";
import { homeFor } from "../../lib/home";
import { SITE, href, t } from "../../lib/i18n";
import { maritimeFor } from "../../lib/maritime";

export default function Maritime({ lang }) {
  const { serviceName, hero, included, vessels, terminal, story, faq, contact } = maritimeFor(lang);
  const kit = homeFor(lang).hero;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description: t(lang).meta.maritime.description,
    url: `${SITE}${href(lang, "maritime")}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Indonesia" },
  };

  return (
    <div className="hm">
      <BarHeader lang={lang} route="maritime" />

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
              <a className="hm-btn hm-btn-ghost" href="#included">
                {hero.ctaSecondary}
              </a>
            </div>
          </div>
          <figure className="hm-hero-kit">
            <img src="/home/terminal.webp" alt={kit.imageAlt} width={960} height={188} fetchPriority="high" />
            <figcaption>{kit.caption}</figcaption>
          </figure>
        </section>

        <section className="hm-section hm-white" id="included">
          <div className="hm-wrap hm-split">
            <div>
              <h2>{included.title}</h2>
              <p className="hm-sub">{included.sub}</p>
            </div>
            <ul className="hm-steps hm-steps-wide">
              {included.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="hm-section">
          <div className="hm-wrap hm-photo">
            <img src={images.marine.src} alt={vessels.alt} loading="lazy" />
            <div>
              <h2>{vessels.title}</h2>
              {vessels.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="hm-section hm-white">
          <div className="hm-wrap hm-split">
            <div>
              <h2>{terminal.title}</h2>
              <p className="hm-sub">{terminal.sub}</p>
            </div>
            <div>
              <table className="hm-spec">
                <tbody>
                  {terminal.rows.map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="gs-note">{terminal.note}</p>
            </div>
          </div>
        </section>

        <section className="hm-section hm-story">
          <div className="hm-wrap hm-split">
            <h2>{story.title}</h2>
            <div className="hm-story-body">
              <p>{story.body}</p>
              <p>
                <Link href={`${href(lang, "home")}#story`} className="hm-link">
                  {story.link}
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="hm-section hm-white" id="faq">
          <div className="hm-wrap hm-split">
            <h2>{faq.title}</h2>
            <div className="hm-faq">
              {faq.items.map((item) => (
                <div key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection lang={lang} content={contact} />
      </main>

      <Footer lang={lang} />
      <StickyChat lang={lang} />
      <JsonLd data={schema} />
    </div>
  );
}
