import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "lorem-ipsum")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Choose the output type: paragraphs, words, or sentences",
  "Set the desired count using the number input",
  "Click Generate and copy the output with one click",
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
          { q: "What is Lorem Ipsum?", a: "Lorem Ipsum is placeholder text derived from a Latin text by Cicero. It is used in design and publishing to mock up layouts." },
          { q: "Is the text truly random?", a: "Yes. Each generation produces a unique combination of words from the standard Lorem Ipsum vocabulary." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
