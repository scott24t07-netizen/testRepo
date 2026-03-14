import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://proposal.example.com";

export const metadata: Metadata = {
  title: "Do You Love Me?",
  description: "A heartfelt love and marriage proposal page.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: "Do You Love Me?",
    description: "A heartfelt love and marriage proposal page.",
    type: "website",
    images: [{ url: "/assets/il_1588xN.7566311702_kx8d (1).avif", width: 1200, height: 630, alt: "Proposal page" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Do You Love Me?",
    description: "A heartfelt love and marriage proposal page.",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#fffaf5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="font-display min-h-screen antialiased">{children}</body>
    </html>
  );
}
