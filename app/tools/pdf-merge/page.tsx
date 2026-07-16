import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "pdf-merge")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Upload two or more PDF files using the drop zone",
  "Reorder pages using the up/down arrows as needed",
  "Click Merge PDFs to download the combined document",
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
          { q: "How many PDFs can I merge at once?", a: "You can merge as many PDFs as your browser memory allows. There is no hard limit." },
          { q: "Will the merged PDF retain the original formatting?", a: "Yes. Each page is copied exactly from the source documents, preserving all content and formatting." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
