import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "pdf-to-jpg")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Upload a PDF file to convert its pages to images",
  "Each page is rendered at high resolution using your browser",
  "Preview and download individual JPGs or all pages as a ZIP archive",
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
          { q: "What resolution are the JPG images?", a: "Pages are rendered at 2x scale for crisp, high-quality output suitable for printing and display." },
          { q: "Can I download all pages at once?", a: "Yes. Click Download All as ZIP to download every page as a separate JPG file in a single archive." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
