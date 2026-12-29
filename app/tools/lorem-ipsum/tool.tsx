"use client";

import { useState } from "react";
import { useCopy } from "../tool-client";

type Mode = "paragraphs" | "words" | "sentences";

const loremWords = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "ut", "aliquip", "ex", "ea",
  "commodo", "consequat", "duis", "aute", "irure", "dolor", "in", "reprehenderit",
  "in", "voluptate", "velit", "esse", "cillum", "dolore", "eu", "fugiat", "nulla",
  "pariatur", "excepteur", "sint", "occaecat", "cupidatat", "non", "proident",
  "sunt", "in", "culpa", "qui", "officia", "deserunt", "mollit", "anim", "id",
  "est", "laborum"
];

function capitalize(w: string) {
  return w.charAt(0).toUpperCase() + w.slice(1);
}

function generate(mode: Mode, count: number): string {
  const n = Math.max(1, count);
  const sentenceLength = () => 5 + Math.floor(Math.random() * 10);

  const makeSentence = () => {
    const len = sentenceLength();
    const words: string[] = [];
    for (let i = 0; i < len; i++) {
      words.push(loremWords[Math.floor(Math.random() * loremWords.length)]);
    }
    return capitalize(words.join(" ")) + ".";
  };

  if (mode === "words") {
    const result: string[] = [];
    for (let i = 0; i < n; i++) {
      result.push(loremWords[Math.floor(Math.random() * loremWords.length)]);
    }
    return result.join(" ");
  }

  if (mode === "sentences") {
    return Array.from({ length: n }, () => makeSentence()).join(" ");
  }

  return Array.from({ length: n }, () =>
    Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => makeSentence()).join(" ")
  ).join("\n\n");
}

export default function LoremIpsumTool() {
  const [count, setCount] = useState(3);
  const [mode, setMode] = useState<Mode>("paragraphs");
  const [output, setOutput] = useState("");
  const { copied, copy } = useCopy();

  const handleGenerate = () => {
    setOutput(generate(mode, count));
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Count</label>
          <input type="number" min={1} max={100} value={count} onChange={e => setCount(Number(e.target.value))}
            className="w-24 rounded-lg border border-border-light bg-base p-4 text-sm focus:border-accent focus:ring-1 focus:ring-accent outline-none"
          />
        </div>
        <div className="flex gap-2">
          {(["paragraphs", "words", "sentences"] as Mode[]).map(m => (
            <button key={m} onClick={() => setMode(m)}
              className={`rounded-lg px-4 py-2.5 text-xs font-medium transition-colors ${mode === m ? "bg-accent text-white" : "border border-border-light text-text-secondary hover:bg-hover"}`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={handleGenerate} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors">Generate</button>
        <button onClick={() => { setOutput(""); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
      </div>

      {output && (
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm text-text-secondary">Output</label>
            <button onClick={() => copy(output)} className="text-xs text-text-secondary hover:underline">{copied ? "Copied!" : "Copy"}</button>
          </div>
          <textarea value={output} readOnly rows={12}
            className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono resize-y"
          />
        </div>
      )}
    </>
  );
}
