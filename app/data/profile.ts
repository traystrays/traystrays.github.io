// Personal details and links used across the site. Edit these in one place.
import { asset } from "../lib/asset";

export const profile = {
  name: "Tracy Sun",
  fullName: "Tracy Xiaoting Sun",
  role: "Engineering Physics student at UBC",
  location: "Vancouver, Canada",
  // Written out with quotes so bots can't scrape it. It is never a clickable link.
  emailDisplay: 'tracy"_sun"@outlook".com"',
  tagline:
    "I build systems where hardware, sensing and software meet, from camera test rigs at Tesla to surgical robot calibration at UBC.",
  // Shown in link previews and search results.
  description:
    "Tracy Sun is a fifth-year Engineering Physics student at the University of British Columbia working on vision systems and medical robotics.",
  // Set this to a JPG/PNG in public/images (for example "/images/profile.jpg")
  // to replace the photo placeholder in the hero.
  photo: "/images/profile.jpg" as string | null,
};

// Section switches. Set to true to show a section again.
export const siteSettings = {
  underConstruction: false, // shows "Website under construction..." instead of the intro text
  showProjects: true,
  showFun: true,
};

export const profileLinks = {
  resume: asset("/resume.pdf"),
  linkedin: "https://www.linkedin.com/in/tracysunxt/",
  github: "https://github.com/traystrays",
};

// The public URL of the deployed site, used for metadata, the sitemap and robots.txt.
// The GitHub Pages workflow sets NEXT_PUBLIC_SITE_URL; otherwise this default is used.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://traystrays.github.io";
