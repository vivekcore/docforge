"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { tools } from "../tools-data";

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filtered = query.trim()
    ? tools.filter(
        (t) =>
          t.name.toLowerCase().includes(query.toLowerCase()) ||
          t.description.toLowerCase().includes(query.toLowerCase()) ||
          t.category.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        router.push(`/tools/${filtered[selectedIndex].slug}`);
        onClose();
      } else if (e.key === "Escape") {
        onClose();
      }
    },
    [filtered, selectedIndex, router, onClose],
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg mx-4 rounded-xl border border-border bg-raised shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 border-b border-border-light px-4">
          <svg
            className="h-4 w-4 shrink-0 text-text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Search tools..."
            className="flex-1 bg-transparent py-3.5 text-sm text-text-primary placeholder-text-muted outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 rounded-md border border-border-light px-1.5 py-0.5 text-[10px] font-medium text-text-muted">
            <span>ESC</span>
          </kbd>
        </div>
        {query.trim() && filtered.length === 0 && (
          <div className="px-4 py-8 text-center text-sm text-text-muted">
            No tools found for &quot;{query}&quot;
          </div>
        )}
        {filtered.length > 0 && (
          <div className="max-h-80 overflow-y-auto p-2">
            {filtered.map((tool, i) => (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                onClick={onClose}
                onMouseEnter={() => setSelectedIndex(i)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  i === selectedIndex
                    ? "bg-accent-subtle text-accent-light"
                    : "text-text-secondary hover:bg-hover hover:text-text-primary"
                }`}
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-subtle text-accent"
                  dangerouslySetInnerHTML={{ __html: tool.icon }}
                />
                <div className="min-w-0 flex-1">
                  <div className="font-medium truncate">{tool.name}</div>
                  <div className="text-xs text-text-muted truncate">
                    {tool.category}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
