import type { Metadata } from "next";
import ToolPageLayout from "../../components/ToolPageLayout";
import JsonFormatterTool from "./tool";
import { toolMetadata, toolJsonLd } from "../seo";
import { tools } from "../../tools-data";

const tool = tools.find((t) => t.slug === "json-formatter")!;

export const metadata: Metadata = toolMetadata(tool);

const howItWorks = [
  "Paste or type your JSON data into the input textarea. The tool accepts any valid JSON string.",
  "Choose an action: Format beautifies the JSON with proper indentation. Minify compresses it into a single line. Validate checks whether the JSON is syntactically correct.",
  "The formatted or validated output appears instantly. Use the Copy button to copy it to your clipboard.",
];

export default function JsonFormatterPage() {
  const jsonLd = toolJsonLd(tool, howItWorks);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolPageLayout
        title={tool.name}
        description={tool.description}
        howItWorks={howItWorks}
        faqs={[
          {
            q: "What is JSON formatting?",
            a: "JSON formatting (also called JSON beautification) takes raw, minified JSON data and adds consistent indentation, line breaks, and spacing to make it human-readable. This is essential for debugging API responses, editing configuration files, and understanding data structures.",
          },
          {
            q: "Is my JSON data sent to a server?",
            a: "No. All JSON processing happens entirely in your browser using JavaScript's built-in JSON parser. Your data never leaves your device — there are no server uploads or data storage.",
          },
          {
            q: "What is the difference between Format and Minify?",
            a: "Format adds indentation and line breaks to make JSON readable. Minify removes all unnecessary whitespace to produce the smallest possible JSON string, which is useful for reducing file size in production.",
          },
        ]}
        relatedCategory={tool.category}
        currentSlug={tool.slug}
      >
        <JsonFormatterTool />
      </ToolPageLayout>
    </>
  );
}
