"use client";

import { useState } from "react";

interface DiffLine {
  type: "added" | "removed" | "unchanged";
  text: string;
}

export default function TextDiffPage() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [diff, setDiff] = useState<DiffLine[]>([]);

  const compare = async () => {
    const { diffLines } = await import("diff");
    const changes = diffLines(left, right);
    const lines: DiffLine[] = [];
    for (const part of changes) {
      const value = part.value;
      if (part.added) {
        lines.push({ type: "added", text: value });
      } else if (part.removed) {
        lines.push({ type: "removed", text: value });
      } else {
        lines.push({ type: "unchanged", text: value });
      }
    }
    setDiff(lines);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Text Diff Checker</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Compare two texts and highlight differences</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Original Text</label>
          <textarea value={left} onChange={e => setLeft(e.target.value)} rows={12}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y"
            placeholder="Paste original text here..."
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Modified Text</label>
          <textarea value={right} onChange={e => setRight(e.target.value)} rows={12}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y"
            placeholder="Paste modified text here..."
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={compare} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Compare</button>
        <button onClick={() => { setLeft(""); setRight(""); setDiff([]); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
      </div>

      {diff.length > 0 && (
        <div className="mt-6">
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Differences</label>
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 text-sm font-mono whitespace-pre-wrap overflow-auto max-h-96">
            {diff.map((line, i) => {
              let style = "border-l-2 border-gray-300 dark:border-gray-600";
              let prefix = "  ";
              if (line.type === "added") { style = "border-l-2 border-gray-900 dark:border-gray-100 bg-gray-100/50 dark:bg-gray-800/30"; prefix = "+ "; }
              else if (line.type === "removed") { style = "border-l-2 border-gray-400 dark:border-gray-400 bg-gray-100 dark:bg-gray-800/60"; prefix = "- "; }
              return (
                <div key={i} className={`${style} px-3 py-0.5`}>
                  <span className="text-gray-400 dark:text-gray-500 select-none">{prefix}</span>
                  {line.text.split("\n").map((t, j) => j > 0 ? <><br /><span className="text-gray-400 dark:text-gray-500 select-none">{prefix}</span>{t}</> : t)}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
