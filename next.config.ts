import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // Serve the supplied WebPs byte for byte.
  devIndicators: false,
};

export default config;
