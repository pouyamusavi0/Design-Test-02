import type { NextConfig } from "next";

const basePath = process.env.NODE_ENV === "production" ? "/Design-Test-02" : "";

const config: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  // Next.js prefixes its bundles. Public files need the same prefix explicitly.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true }, // Serve the supplied WebPs byte for byte.
  devIndicators: false,
};

export default config;
