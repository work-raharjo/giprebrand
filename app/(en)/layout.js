import RootShell, { rootMetadata } from "../../components/RootShell";

export const metadata = rootMetadata;

export default function Layout({ children }) {
  return <RootShell lang="en">{children}</RootShell>;
}
