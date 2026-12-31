import { waLink } from "./Chrome";
import LeadForm from "./LeadForm";
import { company } from "../lib/content";
import { homeFor } from "../lib/home";
import { t } from "../lib/i18n";

// Blok kontak di beranda dan halaman Starlink kapal. Judul, isian, dan sapaan
// berasal dari content, sisanya sama di kedua halaman.
export default function ContactSection({ lang, content }) {
  const s = t(lang);
  const shared = homeFor(lang).contact;

  return (
    <section className="hm-section" id="contact">
      <div className="hm-wrap hm-split">
        <div>
          <h2>{content.title}</h2>
          <p className="hm-sub">{content.sub}</p>
          <p className="hm-direct">
            {shared.hurry}{" "}
            <a className="hm-link" href={waLink(content.greeting)} target="_blank" rel="noopener">
              {shared.chat}
            </a>
          </p>
          <p>
            <a className="hm-link" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </p>
        </div>
        <LeadForm
          fields={content.fields}
          note={shared.note}
          ctaLabel={shared.cta}
          copy={{
            required: s.form.required,
            contactLabel: s.form.contactLabel,
            contactPlaceholder: s.form.contactPlaceholder,
            contactKey: s.form.contactKey,
            sent: s.form.sent,
            greetingLine: content.greeting,
          }}
        />
      </div>
    </section>
  );
}
