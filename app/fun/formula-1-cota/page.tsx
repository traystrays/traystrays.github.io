import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";
import { getFunPage, isVideo } from "../../data/fun";
import { asset } from "../../lib/asset";

const page = getFunPage("formula-1-cota")!;

export const metadata: Metadata = {
  title: page.title,
  alternates: { canonical: `/fun/${page.slug}` },
};

export default function FormulaOneCotaPage() {
  return (
    <>
      <SiteHeader />
      <main id="content">
        <article className="project-detail">
          <Link className="back-link" href="/#fun">← Back to home</Link>
          <h1>{page.title}</h1>

          {page.media.length > 0 ? (
            <div className="fun-media">
              {page.media.map((item) => (
                <figure key={item.src}>
                  {isVideo(item.src) ? (
                    <video
                      src={asset(item.src)}
                      poster={asset(item.poster ?? null) ?? undefined}
                      aria-label={item.caption ?? page.title}
                      controls
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img src={asset(item.src)} alt={item.caption ?? page.title} loading="lazy" />
                  )}
                  {item.caption && <figcaption>{item.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : (
            <p className="fun-media-empty">Photos and videos coming soon.</p>
          )}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
