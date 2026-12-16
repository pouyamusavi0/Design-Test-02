import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/instrument-sans/index.css";
import "./globals.css";

const motionStyles = ["motion/motion", "moments/pinned-chapters/moment", "moments/word-highlight/moment"];

const title = "MAISON VÉRA — The Winter Edit";
const description = "Discover the Autumn / Winter 2026 womenswear collection from Maison Véra, from high-collar coats to sculptural accessories.";

export const metadata: Metadata = {
  title,
  description,
  other: { "page-type": "product", "site-kind": "other" },
  openGraph: { type: "website", title, description, images: ["/images/portrait.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/portrait.webp"] },
  icons: { icon: "/images/earrings.webp" },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://maisonvera.example"),
  ...(process.env.NEXT_PUBLIC_SITE_URL && { alternates: { canonical: "/" } }),
};

export const viewport: Viewport = { themeColor: "#2b241e", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="product" data-radius="soft" data-buttons="arrow" data-motion="" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)" }} />
        {motionStyles.map(file => <link key={file} rel="stylesheet" href={`/assets/${file}.css`} />)}
      </head>
      <body>
        {/* Photo hero, Instrument Serif / Sans, flour-terracotta, mega menu, ring, arrow, brand band, closing wordmark and columns. */}
        {children}
        <Script type="module" src="/assets/motion/motion.js" />
        <Script type="module" src="/assets/moments/moments.js" />
      </body>
    </html>
  );
}
