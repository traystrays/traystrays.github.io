import Link from "next/link";
import { Photo } from "./components/Photo";
import { asset } from "./lib/asset";
import { SiteFooter, SiteHeader, SocialLinks } from "./components/SiteChrome";
import { timeline } from "./data/experience";
import { profile, siteSettings } from "./data/profile";
import { projects } from "./data/projects";
import { funPages } from "./data/fun";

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
                <p className="hero-role">Hi there! Welcome to my portfolio website :D</p>
                <div className="hero-intro">
                  <p>
                    I’m a fifth-year Engineering Physics student at UBC. I enjoy working on{" "}
                    <strong className="highlight">vision systems</strong> and{" "}
                    <strong className="highlight">medical robotics</strong>. My research focuses on{" "}
                    <strong className="highlight">computer-aided interventions</strong> for robotic surgery, and I’m
                    currently developing an augmented reality system that projects ultrasound images onto the surgical
                    view for real-time guidance.
                  </p>
                  <p>
                    I work at the{" "}
                    <a href="https://rcl.ece.ubc.ca/overview/" target="_blank" rel="noopener noreferrer">
                      UBC Robotics and Control Laboratory
                    </a>{" "}
                    on da Vinci surgical systems, supervised by{" "}
                    <a href="https://ece.ubc.ca/tim-salcudean/" target="_blank" rel="noopener noreferrer">
                      Dr. Tim Salcudean
                    </a>
                    . Clinically, I work with{" "}
                    <a href="https://www.vchri.ca/researchers/eitan-prisman" target="_blank" rel="noopener noreferrer">
                      Dr. Eitan Prisman
                    </a>{" "}
                    at the{" "}
                    <a href="https://www.prismanlab.ca/" target="_blank" rel="noopener noreferrer">
                      Prisman Lab
                    </a>{" "}
                    and Vancouver General Hospital. Previously, I was a Camera Hardware Testing Intern at Tesla, working
                    on FSD camera occlusions, and an Instrumentation Design Intern at TRIUMF.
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
            <p className="polaroid-caption">Hello !!</p>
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
                  <p className="project-meta">{project.date}</p>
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
          </div>
          <div className="fun-grid">
            {funPages.map((page, index) => (
              <Link
                className={`small-polaroid fun-link ${index % 2 ? "tilt-right" : "tilt-left"}`}
                href={`/fun/${page.slug}`}
                key={page.slug}
              >
                <div className="project-image square">
                  <Photo src={page.cover} alt={page.title} label={page.title} sizes="(max-width: 700px) 45vw, 220px" />
                </div>
                <span className="fun-link-title">{page.title} <Arrow /></span>
              </Link>
            ))}
          </div>
        </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
