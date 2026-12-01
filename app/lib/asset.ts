// Prefixes a file in public/ with the site's base path, so links to the resume,
// photos and logos still work if the site is ever served from a sub-path on
// GitHub Pages. Next.js adds the base path to page links automatically, but not
// to these plain file paths.
export function asset(path: string): string;
export function asset(path: string | null): string | null;
export function asset(path: string | null) {
  if (!path || !path.startsWith("/")) return path;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
