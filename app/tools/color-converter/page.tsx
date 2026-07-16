import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import ToolClient from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "color-converter")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Use the color picker or type a HEX, RGB, or HSL value",
  "All formats update in real-time as you type",
  "Copy any format to your clipboard with the Copy button",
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
          { q: "What color formats are supported?", a: "HEX (#RRGGBB), RGB (R, G, B), and HSL (Hue, Saturation%, Lightness%) formats are all supported." },
          { q: "Can I input values in any format?", a: "Yes. You can type in any of the three formats and the other two will update automatically." },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <ToolClient />
      </ToolPageLayout>
    </>
  );
}
