// Personal details and links used across the site. Edit these in one place.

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

export const profileLinks = {
  resume: "/resume.pdf",
  linkedin: "https://www.linkedin.com/in/tracysunxt/",
  github: "https://github.com/traystrays",
};

// The public URL of the deployed site, used for metadata, the sitemap and robots.txt.
// Set NEXT_PUBLIC_SITE_URL when you deploy to a custom domain; on Vercel the
// production URL is detected automatically.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
