import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "word-counter")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Type or paste your text into the textarea",
  "Statistics update in real-time as you type",
  "Review word count, character count, sentences, paragraphs, and reading time",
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
          { q: "How is reading time calculated?", a: "Reading time is calculated at 200 words per minute, the average reading speed for adults." },
          { q: "Does it count words in real-time?", a: "Yes. All statistics update instantly as you type or paste text — no button pressing required." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
