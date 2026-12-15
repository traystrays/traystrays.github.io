import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile, siteUrl } from "./data/profile";
import "katex/dist/katex.min.css";
import "./globals.css";

// Roboto is self-hosted (SIL Open Font License, see app/fonts/OFL-LICENSE.txt).
const roboto = localFont({
  src: [
    { path: "./fonts/roboto-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/roboto-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/roboto-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/roboto-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | Engineering Physics, UBC`,
    template: `%s | ${profile.name}`,
  },
  description: profile.description,
  authors: [{ name: profile.fullName }],
  keywords: [
    "Tracy Sun",
    "Engineering Physics",
    "UBC",
    "robotics",
    "computer vision",
    "mechatronics",
    "medical robotics",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} | Engineering Physics, UBC`,
    description: profile.description,
    url: "/",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | Engineering Physics, UBC`,
    description: profile.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#fcfaf5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#content">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
