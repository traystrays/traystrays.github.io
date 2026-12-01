import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "../../components/Photo";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";
import { getProject, projects } from "../../data/projects";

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
          <p className="project-meta">{project.category} · {project.date}</p>
          <h1>{project.title}</h1>
          <p className="project-role">{project.role}</p>
          <p className="project-detail-intro">{project.description}</p>
          <ul className="project-tags" aria-label="Project topics">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>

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
              <p>{project.overview}</p>
              {project.sections.map((section) => (
                <section className="project-detail-section" key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.body && <p>{section.body}</p>}
                  {section.bullets && (
                    <ul className="writeup-list">
                      {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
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
                    <figcaption>{item.caption}</figcaption>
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
