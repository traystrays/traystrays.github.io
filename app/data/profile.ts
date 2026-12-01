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
    "Tracy Sun is a 4th-year Engineering Physics student at the University of British Columbia working on medical robotics, computer vision, and mechatronics.",
  // Set this to a JPG/PNG in public/images (for example "/images/profile.jpg")
  // to replace the photo placeholder in the hero.
  photo: null as string | null,
  // Photos for the Fun section. Set `src` to a file in public/images
  // (e.g. "/images/fun-1.jpg") and edit the captions to match.
  funPhotos: [
    { src: null as string | null, caption: "Outside the lab" },
    { src: null as string | null, caption: "Supermileage at Shell Eco-marathon" },
    { src: null as string | null, caption: "Fresh off the 3D printer" },
    { src: null as string | null, caption: "A cat I can only admire from afar" },
  ],
};

// Section switches. Set to true to show a section again.
export const siteSettings = {
  underConstruction: true, // shows "Website under construction..." instead of the intro text
  showProjects: false,
  showFun: false,
};

export const profileLinks = {
  resume: asset("/resume.pdf"),
  linkedin: "https://www.linkedin.com/in/tracysunxt/",
  github: "https://github.com/traystrays",
};

// The public URL of the deployed site, used for metadata, the sitemap and robots.txt.
// The GitHub Pages workflow sets NEXT_PUBLIC_SITE_URL; otherwise this default is used.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://traystrays.github.io";
