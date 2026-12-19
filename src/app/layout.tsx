import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_EMAIL, SITE_URL, site } from "@/content/site";
import "./globals.css";

/** Instrument Sans for body copy; Archivo for display headings; Geist Mono for eyebrows and labels. */
const instrument = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

const archivo = localFont({
  src: "../../assets/fonts/archivo-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--offer-font",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Answervio — someone answers while you're on the tools",
    template: "%s | Answervio",
  },
  description: site.description,
  applicationName: "Answervio",
  openGraph: {
    siteName: "Answervio",
    locale: "en_GB",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Answervio",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/answervio-mark.svg`,
  description: site.description,
  email: CONTACT_EMAIL,
  areaServed: { "@type": "Country", name: "United Kingdom" },
  knowsAbout: ["AI receptionist", "AI call answering", "Virtual receptionist for tradespeople", "Appointment booking"],
  contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL, availableLanguage: "en-GB" }],
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Answervio",
  url: SITE_URL,
  inLanguage: "en-GB",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "Answervio",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "AI receptionist",
  operatingSystem: "Web",
  url: SITE_URL,
  description: site.description,
  inLanguage: "en-GB",
  featureList: [
    "Answers calls in your business name",
    "Takes caller details and postcode",
    "Books visits in Google Calendar, Cal.com or Calendly",
    "Texts the caller a booking confirmation",
    "Puts urgent calls through to your mobile",
    "Sends a summary after each call",
  ],
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${instrument.variable} ${archivo.variable} ${geistMono.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd data={organisation} />
        <JsonLd data={website} />
        <JsonLd data={software} />
      </body>
    </html>
  );
}
