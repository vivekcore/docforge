import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "base64")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Enter text or a Base64 string in the input area",
  "Click Encode to convert text to Base64, or Decode to convert Base64 back to text",
  "Copy the result to your clipboard with one click",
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
          { q: "What is Base64 encoding used for?", a: "Base64 is commonly used to encode binary data for transmission over text-based protocols like email or embedding images in HTML/CSS." },
          { q: "Can I encode files with this tool?", a: "This tool handles text input only. For file encoding, consider using a dedicated file-to-Base64 converter." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
