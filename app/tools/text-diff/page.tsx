import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "text-diff")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Paste the original text in the left textarea",
  "Paste the modified text in the right textarea",
  "Click Compare to see additions and removals highlighted",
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
          { q: "How are differences displayed?", a: "Added lines are shown with a green left border and + prefix, removed lines with a red border and - prefix." },
          { q: "Can I compare large documents?", a: "Yes, but very large documents may slow down the browser. For best performance, compare documents section by section." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
