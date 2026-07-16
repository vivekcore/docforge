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
    let words: string[] = [];
    for (let i = 0; i < len; i++) {
      words.push(loremWords[Math.floor(Math.random() * loremWords.length)]);
    }
    return capitalize(words.join(" ")) + ".";
  };

  if (mode === "words") {
    let result: string[] = [];
    for (let i = 0; i < n; i++) {
      result.push(loremWords[Math.floor(Math.random() * loremWords.length)]);
    }
    return result.join(" ");
  }

  if (mode === "sentences") {
    return Array.from({ length: n }, () => makeSentence()).join(" ");
  }

  // paragraphs
  return Array.from({ length: n }, () =>
    Array.from({ length: 3 + Math.floor(Math.random() * 4) }, () => makeSentence()).join(" ")
  ).join("\n\n");
}

export default function LoremIpsumPage() {
  const [count, setCount] = useState(3);
  const [mode, setMode] = useState<Mode>("paragraphs");
  const [output, setOutput] = useState("");
  const { copied, copy } = useCopy();

  const handleGenerate = () => {
    setOutput(generate(mode, count));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Lorem Ipsum Generator</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Generate placeholder text for designs</p>
      </div>

      <div className="mb-6 flex flex-wrap items-end gap-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Count</label>
          <input type="number" min={1} max={100} value={count} onChange={e => setCount(Number(e.target.value))}
            className="w-24 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="flex gap-2">
          {(["paragraphs", "words", "sentences"] as Mode[]).map(m => (
            <button key={m} onClick={() => setMode(m)}
              className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${mode === m ? "bg-indigo-600 text-white dark:text-black" : "border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"}`}
            >
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={handleGenerate} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Generate</button>
        <button onClick={() => { setOutput(""); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
      </div>

      {output && (
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Output</label>
            <button onClick={() => copy(output)} className="text-xs text-gray-700 dark:text-gray-300 hover:underline">{copied ? "Copied!" : "Copy"}</button>
          </div>
          <textarea value={output} readOnly rows={12}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 text-sm font-mono resize-y"
          />
        </div>
      )}
    </div>
  );
}
