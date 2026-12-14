import type { Metadata, Viewport } from "next";
import "./globals.css";
import { enhanceScript } from "@/lib/enhance";

export const metadata: Metadata = {
  title: "Akil A · Full stack developer",
  description:
    "Akil A is a MERN stack developer in Coimbatore, India, building a jewellery ERP and a loan management platform at ATTS Technology, plus Travelie and Hloom.",
  openGraph: {
    title: "Akil A · Full stack developer",
    description: "MERN stack developer building full stack web apps, from schema to screen.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400..500&family=Instrument+Serif:ital@1&display=swap"
        />
        <script id="js-flag" dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <script id="enhance" dangerouslySetInnerHTML={{ __html: enhanceScript }} />
      </body>
    </html>
  );
}
