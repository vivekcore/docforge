import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./header";
import Footer from "./footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://docforge.app"),
  title: {
    default: "DocForge - Free Online Tools | Convert, Compress, Edit Files",
    template: "%s | DocForge",
  },
  description:
    "20+ free online tools for documents, text, images, and more. Convert HTML to Markdown, merge/split/compress PDFs, create ZIP archives, generate QR codes, format JSON, and much more. 100% free, no sign-up, files stay on your device.",
  keywords: [
    "free online tools", "PDF merger", "PDF splitter", "HTML to Markdown",
    "ZIP compressor", "image compressor", "JSON formatter", "base64 encoder",
    "QR code generator", "text diff checker", "regex tester", "case converter",
    "word counter", "color converter", "online document tools", "privacy first tools",
  ],
  authors: [{ name: "DocForge" }],
  creator: "DocForge",
  publisher: "DocForge",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://docforge.app",
    siteName: "DocForge",
    title: "DocForge - Free Online Tools | Convert, Compress, Edit Files",
    description:
      "20+ free online tools for documents, text, images, and more. All processing happens in your browser — nothing is ever uploaded.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "DocForge - Free Online Tools",
    description:
      "20+ free online tools — convert, compress, merge, edit. 100% browser-based, nothing leaves your device.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "your-google-site-verification",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "DocForge",
    url: "https://docforge.app",
    description:
      "Free online tools for documents, text, images, and more. All processing happens entirely in your browser — nothing is ever uploaded to any server.",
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

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="application-name" content="DocForge" />
        <meta name="apple-mobile-web-app-title" content="DocForge" />
        <meta name="theme-color" content="#111111" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
