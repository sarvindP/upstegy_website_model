import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { fontSans } from "@/lib/fonts";
import { rootMetadata } from "@/lib/metadata";
import { buildOrganization, buildWebSite } from "@/lib/schema/builders";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = rootMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.defaultLocale}
      data-theme="business"
      className={`${fontSans.variable} min-h-full`}
    >
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/izf6qdf.css" />
      </head>
      <body className={`${fontSans.className} min-h-full font-sans antialiased`}>
        <JsonLd data={buildOrganization()} />
        <JsonLd data={buildWebSite()} />
        <LenisProvider>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          {children}
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}