import Home from "../components/pages/Home";
import { home } from "../lib/home";
import { pageMetadata } from "../lib/i18n";

const base = pageMetadata("en", "home");
const { title, description } = home.meta;

// Beranda hanya satu dan berbahasa Inggris, jadi tidak ada anotasi hreflang.
export const metadata = {
  ...base,
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { ...base.openGraph, title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <Home />;
}
