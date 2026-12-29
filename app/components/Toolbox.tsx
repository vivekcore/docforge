"use client";

import { useState, useSyncExternalStore } from "react";
import { categories, tools, matchesTool } from "../tools-data";
import ToolCard from "./ToolCard";

const key = "docforge.favorites";
let fallback: string | undefined;
function read() {
  try {
    return fallback ?? localStorage.getItem(key) ?? "";
  } catch {
    return fallback ?? "";
  }
}
function store(next: string) {
  try {
    localStorage.setItem(key, next);
    fallback = undefined;
  } catch {
    fallback = next;
  }
  window.dispatchEvent(new Event(key));
}
function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(key, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(key, refresh);
  };
}

export default function Toolbox() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All tools");
  const saved = useSyncExternalStore(subscribe, read, () => "");
  const favorites = tools.filter((t) => saved.split(",").includes(t.slug)).map((t) => t.slug);

  function toggle(slug: string) {
    const next = (
      favorites.includes(slug) ? favorites.filter((s) => s !== slug) : [...favorites, slug]
    ).join(",");
    store(next);
  }

  const results = tools.filter(
    (t) =>
      matchesTool(t, query) &&
      (category === "All tools" ||
        category === t.category ||
        (category === "Saved" && favorites.includes(t.slug))),
  );
  return (
    <section aria-label="Tool directory" className="pb-20">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight">
          Toolbox{" "}
          <span className="text-sm font-normal text-text-muted" aria-live="polite">
            ({results.length})
          </span>
        </h2>
        <label className="flex w-full items-center gap-3 rounded-xl border border-border bg-raised px-4 py-3 focus-within:border-accent sm:w-96">
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            aria-label="Filter tools"
            className="min-w-0 flex-1 text-sm outline-none"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a tool by name or task…"
          />
        </label>
      </div>
      <div className="filters">
        {["All tools", ...categories, "Saved"].map((c) => (
          <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
            {c === "Saved" ? "★ Saved (" + favorites.length + ")" : c}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {results.map((tool) => (
          <div key={tool.slug} className="relative">
            <ToolCard tool={tool} />
            <button
              className="star"
              aria-pressed={favorites.includes(tool.slug)}
              aria-label={"Save " + tool.name}
              onClick={() => toggle(tool.slug)}
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeLinejoin="round"
                strokeWidth="1.7"
                fill={favorites.includes(tool.slug) ? "#ffda6a" : "none"}
              >
                <path d="m12 2 3 6.4 7 1-5 5 1.2 7L12 18l-6.2 3.4 1.2-7-5-5 7-1Z" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      {!results.length && (
        <div className="rounded-xl border border-dashed border-border py-14 text-center">
          <p>
            {category === "Saved" && !favorites.length
              ? "Star a tool to keep it here on this device."
              : "No tools match these filters."}
          </p>
          <button
            className="mt-3 font-semibold text-accent"
            onClick={() => {
              setQuery("");
              setCategory("All tools");
            }}
          >
            Show all tools
          </button>
        </div>
      )}
    </section>
  );
}
