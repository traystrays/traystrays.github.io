import Link from "next/link";
import { profile, profileLinks, siteSettings } from "../data/profile";
import { EmailButton } from "./EmailButton";
import { GitHubIcon, LinkedInIcon, ResumeIcon } from "./Icons";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="logo" href="/">Tracy Sun</Link>
      <nav aria-label="Main navigation">
        <a className="nav-resume" href={profileLinks.resume} target="_blank" rel="noopener noreferrer">Resume</a>
        {siteSettings.showProjects && <Link href="/#projects">Projects</Link>}
        <Link href="/#experience">Career</Link>
        {siteSettings.showFun && <Link href="/#fun">Fun</Link>}
      </nav>
    </header>
  );
}

export function SocialLinks({ className = "hero-actions" }: { className?: string }) {
  const links = [
    { label: "Resume", href: profileLinks.resume, icon: <ResumeIcon /> },
    { label: "LinkedIn", href: profileLinks.linkedin, icon: <LinkedInIcon /> },
    { label: "GitHub", href: profileLinks.github, icon: <GitHubIcon /> },
  ];
  return (
    <div className={className}>
      {links.map(({ label, href, icon }) => (
        <a
          className="button"
          href={href}
          key={label}
          target="_blank"
          rel="noopener noreferrer"
        >
          {icon}
          <span className="button-label">{label}</span>
        </a>
      ))}
      <EmailButton />
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact">
      <div className="footer-inner">
        <p className="footer-cta">
          <strong>Let&apos;s talk.</strong> I&apos;m looking for opportunities in robotics, computer vision and
          mechatronics, in research and in industry.
        </p>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {profile.fullName} · <span className="footer-email">{profile.emailDisplay}</span>
          </p>
          <div>
            <a href={profileLinks.resume} target="_blank" rel="noopener noreferrer">Resume</a>
            <a href={profileLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profileLinks.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
