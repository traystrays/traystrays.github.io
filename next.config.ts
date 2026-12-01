import type { NextConfig } from "next";

// The site is exported as plain static files (the `out/` folder), so it can be
// hosted on GitHub Pages or anywhere else.
//
// GitHub Pages serves a project repo at https://<user>.github.io/<repo>/, so the
// deploy workflow sets NEXT_PUBLIC_BASE_PATH to "/<repo>". Locally it is empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
