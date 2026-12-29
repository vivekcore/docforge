import Link from "next/link";
import type { Tool } from "../tools-data";

export default function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link
      href={`/tools/${tool.slug}`}
      className="directory-card h-full group relative flex flex-col rounded-xl border border-border-light bg-raised p-5 transition-all hover:border-accent-border hover:shadow-[0_0_20px_rgba(6,182,212,0.08)] hover:-translate-y-0.5"
    >
      <span
        data-kind={tool.category} className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle text-accent transition-all group-hover:bg-accent/20 group-hover:scale-105"
        dangerouslySetInnerHTML={{ __html: tool.icon }}
      />
      <h3 className="mb-1.5 text-base font-semibold text-text-primary group-hover:text-accent transition-colors">
        {tool.name}
      </h3>
      <p className="text-sm text-text-secondary leading-relaxed">
        {tool.description}
      </p>
    </Link>
  );
}
