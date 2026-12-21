import type { NextConfig } from "next";

// Static export: the whole site builds to plain files in /out, so it can be
// hosted free on Cloudflare Pages, Vercel or Netlify.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
