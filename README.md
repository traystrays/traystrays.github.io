# Tracy Sun – Personal Portfolio

Personal website built with Next.js (App Router), React and plain CSS. Every page is static, so it can be hosted anywhere.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

In dev mode, each photo placeholder shows the file path it expects. Those hints are hidden on the live site.

Before deploying, run `npm run build && npm run lint` to check everything compiles.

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
   - Fun photos: set each `src` in `funPhotos` in `app/data/profile.ts`.
   - Project cover: set `image: "/images/projects/<slug>.jpg"` on the project in `app/data/projects.ts`.
   - Project gallery: set `src` on each `gallery` item, or edit the captions or add more items.

   - Career logos: save a square PNG/SVG in `public/images/logos/` and set `logo` on the entry in `app/data/experience.ts`.

Anything left as `null` shows a placeholder.

### Updating the resume

Replace `public/resume.pdf` with a newer PDF that has the same name.

## Deploy (Vercel, free)

1. Push this repo to GitHub (`traystrays/personal-website`).
2. At vercel.com, choose **Add New → Project**, import the repo and keep the defaults (it detects Next.js). Then click **Deploy**.
3. Optional: add a custom domain under **Settings → Domains**. If you use one, also set the environment variable `NEXT_PUBLIC_SITE_URL` (e.g. `https://tracysun.com`) so link previews and the sitemap use it.

Every push to `main` then redeploys automatically.
