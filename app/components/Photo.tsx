import Image from "next/image";
import { asset } from "../lib/asset";

type PhotoProps = {
  src: string | null;
  alt: string;
  /** Text shown on the placeholder until a photo is added. */
  label: string;
  /** Suggested file path, shown on the placeholder as a reminder. */
  hint?: string;
  sizes: string;
  priority?: boolean;
};

// Shows the photo when one is set, otherwise a labelled placeholder of the same size.
export function Photo({ src, alt, label, hint, sizes, priority }: PhotoProps) {
  if (src) {
    return <Image src={asset(src)} alt={alt} fill sizes={sizes} priority={priority} />;
  }
  return (
    <span className="photo-placeholder" role="img" aria-label={`${label} (photo coming soon)`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7.5h3l1.5-2h7l1.5 2h3v11H4z" />
        <circle cx="12" cy="13" r="3.2" />
      </svg>
      <span>{label}</span>
      {/* File-path hints only appear in `npm run dev`, never on the live site. */}
      {hint && process.env.NODE_ENV === "development" && <small>{hint}</small>}
    </span>
  );
}
