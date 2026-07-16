import { tools } from "../tools-data";
import ToolCard from "./ToolCard";
import Link from "next/link";

export default function RelatedTools({
  currentSlug,
  category,
}: {
  currentSlug: string;
  category: string;
}) {
  const related = tools
    .filter((t) => t.category === category && t.slug !== currentSlug)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="border-t border-border-light pt-12 mt-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-semibold text-text-primary">
          More {category} Tools
        </h2>
        <Link
          href="/tools"
          className="text-xs text-accent transition-colors hover:text-accent-hover"
        >
          View all tools &rarr;
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  );
}
