import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MathText } from "../../components/MathText";
import { Photo } from "../../components/Photo";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";
import { getProject, projects } from "../../data/projects";
import { asset } from "../../lib/asset";

// Pages are built ahead of time, so this checks public/ once at build time.
function documentAvailable(href: string) {
  if (/^https?:\/\//.test(href)) return true;
  return existsSync(path.join(process.cwd(), "public", href));
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} | Tracy Sun`,
      description: project.description,
      type: "article",
      ...(project.image ? { images: [project.image] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <SiteHeader />
      <main id="content">
        <article className="project-detail">
          <Link className="back-link" href="/#projects">← All projects</Link>
          <p className="project-meta">{project.date}</p>
          <h1>{project.title}</h1>
          <p className="project-detail-intro"><MathText text={project.description} /></p>
          {project.documents && project.documents.length > 0 && (
            <ul className="project-docs" aria-label="Write-ups">
              {project.documents.map((doc) => (
                <li key={doc.href}>
                  {documentAvailable(doc.href) ? (
                    <>
                      {doc.lead}{" "}
                      <a href={asset(doc.href)} target="_blank" rel="noopener noreferrer">here</a>.
                    </>
                  ) : (
                    <>{doc.lead} here <span className="project-docs-soon">(coming soon)</span>.</>
                  )}
                </li>
              ))}
            </ul>
          )}

          <div className="project-detail-photo">
            <div className="project-image">
              <Photo
                src={project.image}
                alt={`${project.title} overview`}
                label={project.title}
                hint={`public/images/projects/${project.slug}.jpg`}
                sizes="(max-width: 860px) 90vw, 792px"
                priority
              />
            </div>
          </div>

          <div className="project-layout">
            <section className="project-writeup" aria-labelledby="overview">
              <h2 id="overview">Overview</h2>
              <p><MathText text={project.overview} /></p>
              {project.sections.map((section) => (
                <section className="project-detail-section" key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.body &&
                    (Array.isArray(section.body) ? section.body : [section.body]).map((paragraph) => (
                      <p key={paragraph}><MathText text={paragraph} /></p>
                    ))}
                  {section.bullets && (
                    <ul className="writeup-list">
                      {section.bullets.map((bullet) => <li key={bullet}><MathText text={bullet} /></li>)}
                    </ul>
                  )}
                  {section.figure && (
                    <figure className="project-figure">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(section.figure.src)} alt={section.figure.caption} loading="lazy" />
                      <figcaption><MathText text={section.figure.caption} /></figcaption>
                    </figure>
                  )}
                  {section.videos && (
                    <div className="project-videos">
                      {section.videos
                        .filter((video) => documentAvailable(video.src))
                        .map((video) => (
                          <figure key={video.src}>
                            <video
                              src={asset(video.src)}
                              poster={asset(video.poster ?? null) ?? undefined}
                              aria-label={video.label}
                              controls
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                            />
                            {video.caption && <figcaption>{video.caption}</figcaption>}
                          </figure>
                        ))}
                    </div>
                  )}
                </section>
              ))}
              {project.note && <p className="project-note">{project.note}</p>}
            </section>

            <aside className="project-aside" aria-label="Project details">
              <div>
                <h2>Tools</h2>
                <ul className="project-tags">
                  {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </div>
              {project.links.length > 0 && (
                <div>
                  <h2>Links</h2>
                  <ul className="aside-links">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          {project.gallery.length > 0 && (
            <section className="project-gallery-section" aria-label="Photos">
              <div className="project-detail-gallery">
                {project.gallery.map((item, i) => (
                  <figure key={item.caption}>
                    <div className="project-image">
                      <Photo
                        src={item.src}
                        alt={item.caption}
                        label="Photo coming soon"
                        hint={`public/images/projects/${project.slug}-${i + 1}.jpg`}
                        sizes="(max-width: 700px) 90vw, 390px"
                      />
                    </div>
                    <figcaption><MathText text={item.caption} /></figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <nav className="project-pager" aria-label="More projects">
            <Link href={`/projects/${previous.slug}`}>
              <span>← Previous</span>
              {previous.title}
            </Link>
            <Link href={`/projects/${next.slug}`}>
              <span>Next →</span>
              {next.title}
            </Link>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
