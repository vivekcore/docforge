import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "pdf-to-word")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Select conversion mode: DOCX to HTML or PDF to Text",
  "Upload your document using the file picker or drag-and-drop",
  "Click Convert and download the output file",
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
          { q: "Can I convert HTML back to DOCX?", a: "This tool converts DOCX to HTML for editing. To create a DOCX from HTML, you would need a separate conversion tool." },
          { q: "How accurate is PDF text extraction?", a: "PDF text extraction works best on digital-born PDFs. Scanned documents may produce limited or no text output." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
