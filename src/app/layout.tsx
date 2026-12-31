import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "lucide-static/font/lucide.css";
import "@/styles/hali/styles.css";
import "./globals.css";
import { CookieConsent } from "@/components/site/CookieConsent";
import { themeInitScript } from "@/lib/theme-script";
import { siteConfig, THEME_COLOR } from "@/lib/site-config";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"] });

const description =
  "Hali keeps your scope, client requests, change decisions and billing in one record — so extra work is decided clearly, delivered properly and never forgotten at invoice time.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Hali | Know what was agreed. Agree what changes.",
  description,
  applicationName: "Hali",
  creator: "PrivexLabs Limited",
  publisher: "PrivexLabs Limited",
  other: {
    "google-adsense-account": "ca-pub-2011703268181940",
  },
  openGraph: { type: "website", siteName: "Hali", title: "Hali", description, url: "/" },
  twitter: { card: "summary_large_image", title: "Hali", description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: THEME_COLOR.light,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
