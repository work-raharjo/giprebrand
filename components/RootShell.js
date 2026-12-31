import "../app/globals.css";
import { company, offices } from "../lib/content";
import { homeFor } from "../lib/home";
import { SITE, locales, t } from "../lib/i18n";

// Kerangka <html> bersama. Ada dua root layout, app/(id) dan app/(en), supaya
// atribut lang sudah benar sejak HTML dikirim server.

export const rootMetadata = {
  metadataBase: new URL(SITE),
  applicationName: company.name,
  authors: [{ name: company.name, url: SITE }],
  creator: company.name,
  publisher: company.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export function JsonLd({ data }) {
  // "<" di-escape supaya isi teks tidak bisa menutup tag script.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export const ORG_ID = `${SITE}/#organization`;

const siteSchema = (lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: company.name,
      alternateName: company.short,
      url: `${SITE}/`,
      logo: `${SITE}/gip-mark.jpg`,
      email: company.email,
      telephone: company.phoneIntl,
      areaServed: { "@type": "Country", name: "Indonesia" },
      address: offices.map((o) => ({
        "@type": "PostalAddress",
        addressLocality: o.city,
        streetAddress: o.addr,
        addressCountry: "ID",
      })),
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${company.waNumber}`,
        contactType: "sales",
        availableLanguage: locales,
      },
      makesOffer: homeFor(lang).industries.items.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item.name, description: item.body },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: company.short,
      alternateName: [company.name, company.domain],
      inLanguage: locales,
      publisher: { "@id": ORG_ID },
    },
  ],
});

export default function RootShell({ lang, children }) {
  return (
    <html lang={t(lang).htmlLang}>
      <body>
        {children}
        <JsonLd data={siteSchema(lang)} />
      </body>
    </html>
  );
}
