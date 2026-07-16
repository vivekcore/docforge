import { tools, categories, categoryIcons } from "../tools-data";
import ToolCard from "../components/ToolCard";
import Breadcrumbs from "../components/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Free Online Tools",
  description:
    "Browse all 17+ free online developer tools. Convert HTML to Markdown, merge and split PDFs, compress ZIP files, format JSON, generate QR codes, and more — all in your browser.",
  openGraph: {
    title: "All Free Online Tools | DocForge",
    description:
      "Browse all 17+ free online developer tools. All processing happens in your browser — nothing leaves your device.",
  },
};

export default function ToolsPage() {
  return (
    <div className="animate-fade-in tool-container py-12 lg:py-16">
      <Breadcrumbs segments={["tools"]} />

      <div className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
          All Free Online Tools
        </h1>
        <p className="mt-2 text-sm text-text-secondary max-w-2xl leading-relaxed">
          Browse our collection of free online utilities. Every tool runs entirely in your browser — no uploads, no servers, complete privacy.
        </p>
      </div>

      {categories.map((cat) => {
        const catTools = tools.filter((t) => t.category === cat);
        if (catTools.length === 0) return null;
        return (
          <div key={cat} className="mb-12 last:mb-0">
            <div className="mb-5 flex items-center gap-2.5">
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-accent-subtle text-accent"
                dangerouslySetInnerHTML={{ __html: categoryIcons[cat] }}
              />
              <h2 className="text-sm font-semibold text-text-primary">{cat}</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {catTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
