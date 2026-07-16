import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "image-compress")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Upload a PNG, JPG, or WebP image",
  "Adjust the quality slider to balance file size and quality",
  "Preview the compressed image and download it",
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
          { q: "What image formats are supported?", a: "PNG, JPG, and WebP images are supported. PNG files are converted to JPEG for compression." },
          { q: "Does this tool reduce image dimensions?", a: "No, it only reduces file size through compression. The pixel dimensions remain unchanged." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
