import type { Metadata } from "next";
import {
  Instrument_Sans,
  Instrument_Serif,
  Cormorant_Garamond,
  Syne,
} from "next/font/google";
import "./globals.css";
import "@/styles/themes.css";
import "@/styles/signal-overrides.css";
import { site } from "@/data/content";
import SiteChrome from "@/components/SiteChrome";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: site.title,
  description: site.mission,
  openGraph: {
    title: site.title,
    description: site.mission,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="aura"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} ${cormorant.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('nk-portfolio-theme-v2');if(t==='aura'||t==='signal'||t==='luxe')document.documentElement.setAttribute('data-theme',t);else document.documentElement.setAttribute('data-theme','aura');}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
