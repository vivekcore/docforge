import ToolPageLayout from "../../components/ToolPageLayout";
import { tools } from "../../tools-data";
import { toolMetadata, toolJsonLd } from "../seo";
import Studio from "./tool";

const tool = tools.find((t) => t.slug === "pdf-studio")!;
export const metadata = toolMetadata(tool);
const steps = [
  "Add PDF, JPG, PNG or WebP files together. Each photo becomes one page.",
  "Drag a page or use its arrows to move it. Rotate or remove pages and undo edits as needed.",
  "Choose a paper size for photos, name your document and download it.",
];

export default function StudioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolJsonLd(tool, steps)) }}
      />
      <ToolPageLayout
        currentSlug={tool.slug}
        title={tool.name}
        description={tool.description}
        relatedCategory={tool.category}
        howItWorks={steps}
        faqs={[
          {
            q: "Will my pages change size?",
            a: "Existing PDF pages keep their dimensions. Photos fit inside the chosen paper without cropping and use a white background.",
          },
          {
            q: "Can I edit signed or interactive documents?",
            a: "Use ordinary, unlocked PDFs. The new document may not retain signatures, forms or bookmarks. Keep your originals.",
          },
        ]}
      >
        <Studio />
      </ToolPageLayout>
    </>
  );
}
