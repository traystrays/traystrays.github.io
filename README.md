# Tracy Sun – Personal Portfolio

Personal website built with Next.js (App Router), React and plain CSS. Every page is static, so it can be hosted anywhere.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

In dev mode, each photo placeholder shows the file path it expects. Those hints are hidden on the live site.

Before deploying, run `npm run build && npm run lint` to check everything compiles.
The build writes a static copy of the site to `out/`.

## Where the content lives

| What | File |
| --- | --- |
| Name, tagline, email text in the footer, profile photo, Fun-section photos, social links | `app/data/profile.ts` |
| Projects (cards, write-ups, links, gallery captions) | `app/data/projects.ts` |
| Career entries (logos, roles, bullets) | `app/data/experience.ts` |
| Homepage layout, intro text and Fun text | `app/page.tsx` |
| Project page layout | `app/projects/[slug]/page.tsx` |
| Styles | `app/globals.css` |
| Resume PDF linked from the site | `public/resume.pdf` |

### Adding photos

1. Put images in `public/images/` (profile and fun photos) or `public/images/projects/` (projects). JPG or PNG at about 1600 px wide works well. 16:9 suits project covers and 4:5 suits the profile photo.
2. Point to them:
   - Profile photo: set `photo: "/images/profile.jpg"` in `app/data/profile.ts`.
   - Fun pages (e.g. Formula 1 COTA): set `cover` and each photo's `src` in `app/data/fun.ts`, with the images in `public/images/fun/`.
   - Project cover: set `image: "/images/projects/<slug>.jpg"` on the project in `app/data/projects.ts`.
   - Project gallery: set `src` on each `gallery` item, or edit the captions or add more items.

   - Career logos: save a square PNG/SVG in `public/images/logos/` and set `logo` on the entry in `app/data/experience.ts`.

Anything left as `null` shows a placeholder.

### Updating the resume

Replace `public/resume.pdf` with a newer PDF that has the same name.

## Deploy (GitHub Pages, free)

The site lives at **https://traystrays.github.io/** and is served from the GitHub repo `traystrays/traystrays.github.io`. Because the repo has that name, GitHub serves it at the root of the domain.

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`. You can follow each deploy in the repo's **Actions** tab; it takes about a minute.

One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

To preview the exported site locally:

```bash
npm run build
npx serve out
```
