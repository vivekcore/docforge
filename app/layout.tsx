import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "./header";
import Footer from "./footer";


const geistMono = localFont({
  src: "../font/GeistPixel-Regular-VariableFont_ELSH.ttf",
  display: "swap",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://docforge-pink.vercel.app"),
  title: {
    default: "DocForge - Free Online Developer Tools | Convert, Compress, Edit",
    template: "%s | DocForge",
  },
  description:
    "17 free browser-based tools for developers and document work. Convert HTML to Markdown, merge/split PDFs, format JSON, generate QR codes, and more. 100% free, no sign-up, files never leave your device.",
  keywords: [
    "free online tools", "developer tools", "PDF merger", "PDF splitter",
    "HTML to Markdown", "JSON formatter", "base64 encoder", "QR code generator",
    "text diff checker", "regex tester", "case converter", "word counter",
    "color converter", "image compressor", "ZIP compressor", "online utilities",
  ],
  authors: [{ name: "DocForge" }],
  creator: "DocForge",
  publisher: "DocForge",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://docforge-pink.vercel.app",
    siteName: "DocForge",
    title: "DocForge - Free Online Developer Tools",
    description:
      "17 free browser-based tools. All processing happens in your browser — nothing is ever uploaded.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DocForge - Free Online Developer Tools",
    description:
      "17 free browser-based tools — convert, compress, merge, edit. 100% browser-based, nothing leaves your device.",
  },
  verification: {
    google: "9Lh4ONjHql8zsfk9WyfmhSCVgKk3fJBx0rDPVNNw_1E",
  },
  category: "technology",
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "DocForge",
  url: "https://docforge-pink.vercel.app",
  description:
    "Free online developer tools for documents, text, images, and more. All processing happens entirely in your browser — nothing is ever uploaded to any server.",
  applicationCategory: "UtilityApplication",
  operatingSystem: "All",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "HTML to Markdown converter",
    "PDF merge and split",
    "PDF to JPG converter",
    "ZIP compressor and extractor",
    "Image compressor",
    "JSON formatter and validator",
    "QR code generator",
    "Base64 encode/decode",
    "URL encoder/decoder",
    "Case converter",
    "Word counter",
    "Text diff checker",
    "Regex tester",
    "Color converter",
    "Lorem ipsum generator",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <link rel="icon" type="image/svg+xml" href="/mark.svg" sizes="any" />
        <meta name="application-name" content="DocForge" />
        <meta name="apple-mobile-web-app-title" content="DocForge" />
        <meta name="theme-color" content="#f8f8f3" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="min-h-full flex flex-col bg-base text-text-primary">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
