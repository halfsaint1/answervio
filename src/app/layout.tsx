import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_EMAIL, SITE_URL, site } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Answervio: AI receptionist for tradespeople",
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
  themeColor: "#0f2e38",
  colorScheme: "light",
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Answervio",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/answervio-mark.png`,
  email: CONTACT_EMAIL,
  contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: CONTACT_EMAIL }],
};

const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Answervio",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: site.description,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={archivo.variable}>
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
        <JsonLd data={software} />
      </body>
    </html>
  );
}
