import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { publicPath } from "./paths";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";

const motionStyles = ["motion/motion", "moments/pinned-chapters/moment", "moments/word-highlight/moment"];

const title = "MAISON VÉRA — The Winter Edit";
const description = "Discover the Autumn / Winter 2026 womenswear collection from Maison Véra, from high-collar coats to sculptural accessories.";

const defaultOrigin = process.env.NODE_ENV === "production"
  ? "https://pouyamusavi0.github.io"
  : "http://localhost:3000";
const site = new URL(publicPath("/"), process.env.NEXT_PUBLIC_SITE_URL || defaultOrigin);
const portrait = new URL("images/portrait.webp", site);

export const metadata: Metadata = {
  title,
  description,
  other: { "page-type": "product", "site-kind": "other" },
  metadataBase: site,
  alternates: { canonical: site.href },
  openGraph: { type: "website", title, description, url: site, images: [portrait] },
  twitter: { card: "summary_large_image", title, description, images: [portrait] },
  icons: { icon: publicPath("/images/earrings.webp") },
};

export const viewport: Viewport = { themeColor: "#2b241e", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="product" data-radius="soft" data-buttons="arrow" data-motion="" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)" }} />
        {motionStyles.map(file => <link key={file} rel="stylesheet" href={publicPath(`/assets/${file}.css`)} />)}
      </head>
      <body>
        {/* Photo hero, Instrument Serif / Sans, flour-terracotta, mega menu, ring, arrow, brand band, closing wordmark and columns. */}
        {children}
        <Script type="module" src={publicPath("/assets/motion/motion.js")} />
        <Script type="module" src={publicPath("/assets/moments/moments.js")} />
      </body>
    </html>
  );
}
