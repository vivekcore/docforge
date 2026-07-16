import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "regex-tester")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Enter your regular expression pattern in the Pattern field",
  "Add flags like g (global) or i (case-insensitive) as needed",
  "Type test text and see real-time match results",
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
          { q: "What regex engine does this use?", a: "It uses JavaScript's built-in RegExp engine, which supports most common regex features." },
          { q: "What flags are commonly used?", a: "Common flags include g (global match), i (case-insensitive), m (multiline), s (dotall), and u (unicode)." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
