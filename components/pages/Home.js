import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./home.css";
import BarHeader from "../BarHeader";
import { Footer } from "../Chrome";
import ContactSection from "../ContactSection";
import GenScene from "../GenScene";
import IndustryTabs from "../IndustryTabs";
import MastScene from "../MastScene";
import StickyChat from "../StickyChat";
import { clients, images } from "../../lib/content";
import { homeFor } from "../../lib/home";
import { href, t } from "../../lib/i18n";

export default function Home({ lang }) {
  const s = t(lang);
  const home = homeFor(lang);
  const { hero, kit, mast, industries, story, how, contact } = home;
  const items = industries.items.map(({ image, src, route, ...rest }) => ({
    ...rest,
    src: src || images[image].src,
    href: route ? href(lang, route) : "#contact",
  }));

  return (
    <div className="hm">
      <BarHeader lang={lang} route="home" />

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

        <ContactSection lang={lang} content={contact} />
      </main>

      <Footer lang={lang} />
      <StickyChat lang={lang} />
    </div>
  );
}
