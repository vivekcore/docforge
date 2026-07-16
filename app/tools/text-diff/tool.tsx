"use client";

import { useState } from "react";

interface DiffLine {
  type: "added" | "removed" | "unchanged";
  text: string;
}

export default function TextDiffTool() {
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
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Original Text</label>
          <textarea value={left} onChange={e => setLeft(e.target.value)} rows={12}
            className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y"
            placeholder="Paste original text here..."
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Modified Text</label>
          <textarea value={right} onChange={e => setRight(e.target.value)} rows={12}
            className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y"
            placeholder="Paste modified text here..."
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={compare} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors">Compare</button>
        <button onClick={() => { setLeft(""); setRight(""); setDiff([]); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
      </div>

      {diff.length > 0 && (
        <div className="mt-6">
          <label className="mb-1.5 block text-sm text-text-secondary">Differences</label>
          <div className="rounded-lg border border-border-light bg-base p-4 text-sm font-mono whitespace-pre-wrap overflow-auto max-h-96">
            {diff.map((line, i) => {
              let style = "border-l-2 border-border";
              let prefix = "  ";
              if (line.type === "added") { style = "border-l-2 border-accent bg-accent-subtle"; prefix = "+ "; }
              else if (line.type === "removed") { style = "border-l-2 border-error/20 bg-error/5"; prefix = "- "; }
              return (
                <div key={i} className={`${style} px-3 py-0.5`}>
                  <span className="text-text-muted select-none">{prefix}</span>
                  {line.text.split("\n").map((t, j) => j > 0 ? <><br /><span className="text-text-muted select-none">{prefix}</span>{t}</> : t)}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
