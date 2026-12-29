"use client";

import { useState, useEffect } from "react";
import CommandPalette from "./CommandPalette";

export default function SearchBar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <button
        aria-label="Quick search"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg border border-border-light bg-raised px-3 py-1.5 text-xs text-text-muted transition-colors hover:border-accent-border hover:text-text-secondary justify-center min-h-10 min-w-10"
      >
        <svg
          className="h-3.5 w-3.5 shrink-0"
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
        <span className="hidden sm:inline">Quick search</span>
        <kbd className="ml-auto hidden sm:inline-flex items-center gap-0.5 rounded border border-border-light px-1.5 py-0.5 text-[10px] font-medium text-text-muted">
          <span className="text-[9px]">Ctrl + </span>K
        </kbd>
      </button>
      {open && <CommandPalette onClose={() => setOpen(false)} />}
    </>
  );
}
