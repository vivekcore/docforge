import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "pdf-split")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Upload a PDF file to see its page count",
  "Tap previews or specify the pages to extract using ranges like 1-3,5,7-9",
  "Download a single PDF or a ZIP with one PDF per selected page",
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
          { q: "What page range formats are supported?", a: "You can use comma-separated values (1,3,5), ranges (1-5), or a combination of both (1-3,5,7-9)." },
          { q: "Does the original PDF remain unchanged?", a: "Yes. The tool creates a new PDF with your selected pages. The original file is never modified." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
