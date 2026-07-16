import { tools, categories, categoryIcons } from "../tools-data";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Free Online Tools",
  description:
    "Browse all 20+ free online tools. Convert HTML to Markdown, merge and split PDFs, compress ZIP files, format JSON, generate QR codes, and more — all in your browser.",
  openGraph: {
    title: "All Free Online Tools | DocForge",
    description:
      "Browse all 20+ free online tools. All processing happens in your browser — nothing leaves your device.",
  },
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
          All Free Online Tools
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Browse our collection of free online utilities. Every tool runs entirely in your browser — no uploads, no servers, complete privacy.
        </p>
      </div>
      {categories.map((cat) => {
        const catTools = tools.filter((t) => t.category === cat);
        if (catTools.length === 0) return null;
        return (
          <div key={cat} className="mb-12 last:mb-0">
            <div className="mb-4 flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                dangerouslySetInnerHTML={{ __html: categoryIcons[cat] }}
              />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{cat}</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {catTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 transition-all hover:shadow-md hover:border-gray-300 dark:hover:border-gray-700"
                >
                  <div className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${tool.color} text-white`}
                    dangerouslySetInnerHTML={{ __html: tool.icon }}
                  />
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{tool.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{tool.description}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
