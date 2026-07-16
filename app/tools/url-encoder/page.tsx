import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "url-encoder")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Type or paste a URL or text string",
  "Click Encode to safely encode special characters, or Decode to reverse the process",
  "Copy the result with a single click",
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
          { q: "What characters does URL encoding handle?", a: "URL encoding converts special characters like spaces, &, ?, %, and non-ASCII characters into their percent-encoded form." },
          { q: "Is the data sent to a server?", a: "No. All encoding and decoding happens locally in your browser." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
