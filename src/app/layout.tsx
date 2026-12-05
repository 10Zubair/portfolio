import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { GITHUB_HANDLE, SITE } from "@/lib/constants";
import { themeBootScript } from "@/lib/theme";
import { cn } from "@/lib/utils";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = `${SITE.name} | ${SITE.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: { default: title, template: `%s | ${SITE.name}` },
  description: SITE.tagline,
  keywords: [
    "Senior Full Stack Engineer",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Stripe",
    "Chargebee",
    "Subscription billing",
    "Claude API",
    "Cloudflare Workers",
    "Remote",
    SITE.name,
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE.domain,
    siteName: SITE.name,
    title,
    description: SITE.tagline,
  },
  twitter: { card: "summary_large_image", title, description: SITE.tagline },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
  colorScheme: "dark light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  worksFor: { "@type": "Organization", name: "Devsloop Tech" },
  address: { "@type": "PostalAddress", addressLocality: SITE.location },
  alumniOf: { "@type": "CollegeOrUniversity", name: "GIFT University" },
  email: `mailto:${SITE.email}`,
  telephone: SITE.phone.replace(/\s+/g, ""),
  url: SITE.domain,
  sameAs: [`https://github.com/${GITHUB_HANDLE}`],
} as const;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(geistSans.variable, geistMono.variable)} suppressHydrationWarning>
      <head>
        {/* Sets the theme and the `js` reveal flag before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="bg-bg text-text flex min-h-dvh flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
