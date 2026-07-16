import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "zip")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Choose between Compress and Extract mode",
  "Upload your files or ZIP archive via drag-and-drop or file browser",
  "Click Create ZIP or browse extracted contents",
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
          { q: "What is the maximum file size?", a: "The ZIP tool works entirely in your browser, so file size is limited by available memory. For very large files, consider using a desktop application." },
          { q: "Are my files uploaded to a server?", a: "No. All processing happens locally in your browser using JSZip. Your files never leave your device." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
