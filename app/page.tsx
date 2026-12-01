import Link from "next/link";
import { Photo } from "./components/Photo";
import { asset } from "./lib/asset";
import { SiteFooter, SiteHeader, SocialLinks } from "./components/SiteChrome";
import { timeline } from "./data/experience";
import { profile, siteSettings } from "./data/profile";
import { projects } from "./data/projects";

const Arrow = () => <span aria-hidden="true">↗</span>;

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="content">
        <section className="hero">
          <div className="hero-content">
            <h1>{profile.name}</h1>
            {siteSettings.underConstruction ? (
              <p className="hero-role">Website under construction...</p>
            ) : (
              <>
                <p className="hero-role">
                  4th-year Engineering Physics student at the University of British Columbia
                </p>
                <div className="hero-intro">
                  <p>
                    Engineering Physics blends mechanical, electrical and computer engineering with physics and
                    math, and I specialize in mechatronics. I enjoy work that crosses those lines: designing the
                    fixture, writing the firmware and the test automation, then building the image pipeline that
                    tells me whether it worked.
                  </p>
                  <p>
                    Lately that has led me toward medical robotics and perception, where getting a calibration right
                    decides whether a surgeon can trust what they see.
                  </p>
                </div>
              </>
            )}
            <SocialLinks />
          </div>
          <div className="hero-polaroid">
            <div className="hero-photo">
              <Photo
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                label="Photo of Tracy"
                hint="public/images/profile.jpg → set profile.photo"
                sizes="250px"
                priority
              />
            </div>
            <p className="polaroid-caption">Vancouver, BC</p>
          </div>
        </section>

        {siteSettings.showProjects && (
        <section className="section" id="projects" aria-labelledby="projects-heading">
          <div className="section-heading">
            <h2 id="projects-heading">Projects</h2>
            <p>Research, internships, design team and course projects. Click any card for the full write-up.</p>
          </div>
          <div className="project-gallery">
            {projects.map((project, index) => (
              <Link className="project-card polaroid-frame" href={`/projects/${project.slug}`} key={project.slug}>
                <div className="project-image">
                  <Photo
                    src={project.image}
                    alt=""
                    label={project.title}
                    hint={`public/images/projects/${project.slug}.jpg`}
                    sizes="(max-width: 700px) min(100vw - 66px, 374px), (max-width: 904px) calc((100vw - 88px) / 2 - 26px), 382px"
                    priority={index < 2}
                  />
                  <span className="project-arrow"><Arrow /></span>
                </div>
                <div className="project-caption">
                  <p className="project-meta">{project.category} · {project.date}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-tags" aria-label="Project topics">
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </Link>
            ))}
          </div>

        </section>
        )}

        <section className="section experience" id="experience" aria-labelledby="experience-heading">
          <div className="section-heading">
            <h2 id="experience-heading">Career</h2>
          </div>
          <ol className="career">
            {timeline.map((entry) => {
              const logo = (
                <span className="career-logo">
                  {entry.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(entry.logo)} alt={`${entry.organization} logo`} width={48} height={48} />
                  ) : (
                    <span className="career-logo-fallback" aria-label={`${entry.organization} logo`}>{entry.initials}</span>
                  )}
                </span>
              );
              return (
                <li key={`${entry.title}-${entry.organization}`} className="career-item">
                  {entry.url ? (
                    <a href={entry.url} target="_blank" rel="noopener noreferrer" className="career-logo-link" aria-label={entry.organization}>{logo}</a>
                  ) : logo}
                  <div className="career-body">
                    <h3>{entry.title}</h3>
                    <p className="career-meta">
                      <span className="career-org">{entry.organization}</span>
                      <span aria-hidden="true">|</span>
                      <span>{entry.location} {entry.flag}</span>
                      <span aria-hidden="true">|</span>
                      <span>{entry.date}</span>
                    </p>
                    <ul className="writeup-list career-bullets">
                      {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>

        </section>

        {siteSettings.showFun && (
        <section className="section fun" id="fun" aria-labelledby="fun-heading">
          <div className="section-heading">
            <h2 id="fun-heading">Fun</h2>
            <p>I love cats, but I&apos;m allergic to them. When I&apos;m not in the lab, I&apos;m usually 3D printing something.</p>
          </div>
          <div className="fun-grid">
            {profile.funPhotos.map((photo, index) => (
              <figure className={`small-polaroid ${index % 2 ? "tilt-right" : "tilt-left"}`} key={photo.caption}>
                <div className="project-image square">
                  <Photo src={photo.src} alt={photo.caption} label="Photo coming soon" hint={`public/images/fun-${index + 1}.jpg`} sizes="(max-width: 700px) 45vw, 220px" />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
