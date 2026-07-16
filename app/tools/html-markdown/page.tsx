"use client";

import { useState } from "react";
import { useCopy } from "../tool-client";

export default function HtmlMarkdownPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"to-md" | "to-html">("to-md");
  const [error, setError] = useState("");
  const { copied, copy } = useCopy();

  const convert = async () => {
    setError("");
    if (!input.trim()) { setOutput(""); return; }
    try {
      if (mode === "to-md") {
        const Turndown = (await import("turndown")).default;
        const turndown = new Turndown({ headingStyle: "atx", codeBlockStyle: "fenced" });
        setOutput(turndown.turndown(input));
      } else {
        const { marked } = await import("marked");
        setOutput(await marked.parse(input));
      }
    } catch (e) {
      setError(String(e));
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">HTML ↔ Markdown</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Convert between HTML and Markdown instantly.</p>
      </div>

      <div className="mb-6 flex gap-2">
        <button onClick={() => { setMode("to-md"); setOutput(""); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === "to-md" ? "bg-indigo-600 text-white dark:text-black" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>HTML → Markdown</button>
        <button onClick={() => { setMode("to-html"); setOutput(""); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === "to-html" ? "bg-indigo-600 text-white dark:text-black" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>Markdown → HTML</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">{mode === "to-md" ? "HTML" : "Markdown"}</label>
          <textarea value={input} onChange={e => setInput(e.target.value)} rows={16}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y"
            placeholder={mode === "to-md" ? "<h1>Hello World</h1>" : "# Hello World"}
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">{mode === "to-md" ? "Markdown" : "HTML"}</label>
            {output && <button onClick={() => copy(output)} className="text-xs text-gray-700 dark:text-gray-300 hover:underline">{copied ? "Copied!" : "Copy"}</button>}
          </div>
          <textarea value={output} readOnly rows={16}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 text-sm font-mono resize-y"
            placeholder="Output will appear here..."
          />
        </div>
      </div>

      {error && <div className="mt-4 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 rounded-lg p-3">{error}</div>}

      <div className="mt-4 flex gap-2">
        <button onClick={convert} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Convert</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
      </div>

      <div className="mt-4 flex gap-4">
        <button onClick={() => setInput("<h1>Hello World</h1>\n<p>This is a <strong>paragraph</strong> with <a href='#'>a link</a>.</p>\n<ul>\n<li>Item 1</li>\n<li>Item 2</li>\n</ul>")} className="text-xs text-gray-700 dark:text-gray-300 hover:underline">Sample HTML</button>
        <button onClick={() => setInput("# Hello World\n\nThis is a **paragraph** with [a link](#).\n\n- Item 1\n- Item 2")} className="text-xs text-gray-700 dark:text-gray-300 hover:underline">Sample Markdown</button>
      </div>
    </div>
  );
}
