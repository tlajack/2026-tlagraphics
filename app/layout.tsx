import type { Metadata } from "next";
import Script from "next/script";
import { Ancizar_Sans, IBM_Plex_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import JsonLd from "./components/JsonLd";
import { getLocalBusinessSchema } from "./lib/structured-data";
import { BASE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "./lib/metadata";
import "./globals.css";

const ancizar = Ancizar_Sans({
  subsets: ["latin"],
  variable: "--font-ancizar",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${SITE_NAME} | Full-Service Graphics & Signage in Ontario`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: SITE_NAME,
    url: BASE_URL,
    title: `${SITE_NAME} | Full-Service Graphics & Signage in Ontario`,
    description: DEFAULT_DESCRIPTION,
  },
  icons: {
    icon: "/tla-icon.svg",
    shortcut: "/tla-icon.svg",
    apple: "/tla-icon.svg",
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ancizar.variable} ${plexMono.variable}`}>
      <head>
        <meta name="theme-color" content="#0c1516" />
      </head>
      <body>
        <JsonLd data={getLocalBusinessSchema()} />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-VBWE8K4EVR"
          strategy="lazyOnload"
        />
        <Script id="ga-init" strategy="lazyOnload">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-VBWE8K4EVR');`}
        </Script>
      </body>
    </html>
  );
}
