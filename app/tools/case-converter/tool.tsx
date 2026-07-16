"use client";

import { useState, useMemo } from "react";
import { useCopy } from "../tool-client";

type CaseType = "upper" | "lower" | "title" | "camel" | "pascal" | "snake" | "kebab" | "constant";

const cases: { key: CaseType; label: string }[] = [
  { key: "upper", label: "UPPER" },
  { key: "lower", label: "lower" },
  { key: "title", label: "Title Case" },
  { key: "camel", label: "camelCase" },
  { key: "pascal", label: "PascalCase" },
  { key: "snake", label: "snake_case" },
  { key: "kebab", label: "kebab-case" },
  { key: "constant", label: "CONSTANT_CASE" },
];

function toWords(text: string): string[] {
  return text.match(/[a-zA-Z0-9]+/g) || [];
}

function convert(text: string, type: CaseType): string {
  const words = toWords(text);
  if (words.length === 0) return "";
  switch (type) {
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "title":
      return words.map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join(" ");
    case "camel":
      return words[0].toLowerCase() + words.slice(1).map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join("");
    case "pascal":
      return words.map(w => w[0].toUpperCase() + w.slice(1).toLowerCase()).join("");
    case "snake":
      return words.map(w => w.toLowerCase()).join("_");
    case "kebab":
      return words.map(w => w.toLowerCase()).join("-");
    case "constant":
      return words.map(w => w.toUpperCase()).join("_");
  }
}

export default function CaseConverterTool() {
  const [input, setInput] = useState("");
  const [selectedCase, setSelectedCase] = useState<CaseType>("upper");
  const { copied, copy } = useCopy();

  const output = useMemo(() => convert(input, selectedCase), [input, selectedCase]);

  return (
    <>
      <div className="mb-4">
        <label className="mb-1.5 block text-sm text-text-secondary">Input Text</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} rows={6}
          className="w-full rounded-lg border border-border-light bg-base p-4 text-sm focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y"
          placeholder="Enter text to convert..."
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {cases.map(c => (
          <button key={c.key} onClick={() => setSelectedCase(c.key)}
            className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${selectedCase === c.key ? "bg-accent text-white" : "border border-border-light text-text-secondary hover:bg-hover"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {output && (
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm text-text-secondary">Output</label>
            <button onClick={() => copy(output)} className="text-xs text-text-secondary hover:underline">{copied ? "Copied!" : "Copy"}</button>
          </div>
          <textarea value={output} readOnly rows={6}
            className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono resize-y"
          />
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button onClick={() => { setInput(""); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
      </div>
    </>
  );
}
