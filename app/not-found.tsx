import Link from "next/link";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" className="not-found">
        <p className="eyebrow">404</p>
        <h1>This page wandered off.</h1>
        <p>The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link className="text-link" href="/">← Back to the homepage</Link>
      </main>
      <SiteFooter />
    </>
  );
}
