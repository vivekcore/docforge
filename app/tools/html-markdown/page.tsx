import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "html-markdown")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Enter your HTML or Markdown in the input area",
  "Select the conversion direction (HTML → Markdown or Markdown → HTML)",
  "Click Convert to see the result instantly",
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
          { q: "Does it support all HTML elements?", a: "Most common HTML elements are supported including headings, paragraphs, lists, links, images, tables, and code blocks." },
          { q: "Is my data sent to a server?", a: "No. All conversion happens locally in your browser. Your data never leaves your device." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
