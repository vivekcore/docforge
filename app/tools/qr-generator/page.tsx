import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "qr-generator")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Enter the text or URL you want to encode",
  "Choose the QR code size (Small, Medium, or Large)",
  "Click Generate and download the QR code as a PNG image",
];

export default function ToolPage() {
  const jsonLd = toolJsonLd(tool, howItWorks);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ToolPageLayout
        title={tool.name}
        description={tool.description}
        howItWorks={howItWorks}
        faqs={[
          { q: "What can I encode in a QR code?", a: "URLs, plain text, phone numbers, email addresses, and more. URLs are recommended for the best user experience." },
          { q: "Is my data sent to a server?", a: "No. The QR code is generated entirely in your browser using the qrcode library." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
