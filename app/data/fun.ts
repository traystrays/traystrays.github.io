// Pages linked from the Fun section on the homepage. Each one is a page of
// photos and videos.
//
// Adding media: put photos in public/images/fun/ and videos in public/videos/,
// then list them in `media`, e.g.
//   { src: "/images/fun/f1-cota-1.jpg", caption: "Turn 1" },
//   { src: "/videos/f1-cota-start.mp4", poster: "/images/fun/f1-cota-start.jpg" },
// Files ending in .mp4, .webm or .mov show as videos; everything else as photos.
// Videos should be H.264 MP4 so they play in every browser. Captions are optional.
// `cover` is the photo on the homepage card (null shows a placeholder).

export type FunMedia = {
  src: string;
  caption?: string;
  /** Still image shown before a video starts. */
  poster?: string;
};

export type FunPage = {
  slug: string;
  title: string;
  cover: string | null;
  media: FunMedia[];
};

export const funPages: FunPage[] = [
  {
    slug: "formula-1-cota",
    title: "Formula 1 COTA",
    cover: null,
    media: [],
  },
];

export function getFunPage(slug: string) {
  return funPages.find((page) => page.slug === slug);
}

export function isVideo(src: string) {
  return /\.(mp4|webm|mov)$/i.test(src);
}
