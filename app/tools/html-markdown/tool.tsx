"use client";

import { useState } from "react";
import { useCopy } from "../tool-client";

export default function HtmlMarkdownTool() {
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
    <>
      <div className="mb-6 flex gap-2">
        <button onClick={() => { setMode("to-md"); setOutput(""); }} className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${mode === "to-md" ? "bg-accent text-white" : "bg-hover text-text-secondary hover:bg-accent-subtle"}`}>HTML → Markdown</button>
        <button onClick={() => { setMode("to-html"); setOutput(""); }} className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${mode === "to-html" ? "bg-accent text-white" : "bg-hover text-text-secondary hover:bg-accent-subtle"}`}>Markdown → HTML</button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">{mode === "to-md" ? "HTML" : "Markdown"}</label>
          <textarea value={input} onChange={e => setInput(e.target.value)} rows={16}
            className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y"
            placeholder={mode === "to-md" ? "<h1>Hello World</h1>" : "# Hello World"}
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm text-text-secondary">{mode === "to-md" ? "Markdown" : "HTML"}</label>
            {output && <button onClick={() => copy(output)} className="text-xs text-text-secondary hover:underline">{copied ? "Copied!" : "Copy"}</button>}
          </div>
          <textarea value={output} readOnly rows={16}
            className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono resize-y"
            placeholder="Output will appear here..."
          />
        </div>
      </div>

      {error && <div className="mt-4 text-sm text-text-secondary bg-raised rounded-lg p-3">{error}</div>}

      <div className="mt-4 flex gap-2">
        <button onClick={convert} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors">Convert</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
      </div>

      <div className="mt-4 flex gap-4">
        <button onClick={() => setInput("<h1>Hello World</h1>\n<p>This is a <strong>paragraph</strong> with <a href='#'>a link</a>.</p>\n<ul>\n<li>Item 1</li>\n<li>Item 2</li>\n</ul>")} className="text-xs text-text-secondary hover:underline">Sample HTML</button>
        <button onClick={() => setInput("# Hello World\n\nThis is a **paragraph** with [a link](#).\n\n- Item 1\n- Item 2")} className="text-xs text-text-secondary hover:underline">Sample Markdown</button>
      </div>
    </>
  );
}
