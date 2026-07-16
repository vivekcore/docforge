import Image from "next/image";
import Link from "next/link";
import { tools, categories } from "./tools-data";

export default function Footer() {
  return (
    <footer className="border-t border-border-light bg-raised">
      <div className="tool-container py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <Image src="/logo.png" alt="DocForge" width={24} height={24} className="shrink-0" />
              <span className="text-sm font-bold text-text-primary">DocForge</span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed max-w-sm">
              Free browser-based developer tools. All processing happens entirely on your device — nothing is ever uploaded.
            </p>
          </div>
          {categories.map((cat) => {
            const catTools = tools.filter((t) => t.category === cat);
            if (catTools.length === 0) return null;
            return (
              <div key={cat}>
                <h3 className="text-xs font-semibold text-text-primary mb-4 uppercase tracking-wider">{cat}</h3>
                <ul className="space-y-2">
                  {catTools.map((tool) => (
                    <li key={tool.slug}>
                      <Link
                        href={`/tools/${tool.slug}`}
                        className="text-xs text-text-muted transition-colors hover:text-accent"
                      >
                        {tool.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="mt-14 pt-6 border-t border-border-light flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-text-muted">
          <p>&copy; {new Date().getFullYear()} DocForge. All tools run in your browser.</p>
          <div className="flex gap-6">
            <Link href="/tools" className="hover:text-accent transition-colors">All Tools</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
