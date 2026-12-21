import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";

import { bodyFont, headingFont } from "@/config/fonts";
import { defaultOgImage, pageOpenGraph } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.titleSuffix,
    template: `%s - ${siteConfig.titleSuffix}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // Google asks for a square icon whose side is a multiple of 48 px; the ICO carries 48/32/16.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: pageOpenGraph(undefined, [defaultOgImage]),
  // Let search engines show large image previews and full snippets.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#1166b5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={cn(headingFont.variable, bodyFont.variable)}>
      <body suppressHydrationWarning className="flex min-h-dvh flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
