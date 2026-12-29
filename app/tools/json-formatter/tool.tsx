"use client";

import { useState } from "react";
import { useCopy } from "../tool-client";

export default function JsonFormatterTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const { copied, copy } = useCopy();

  const format = () => {
    setError("");
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
    } catch (e) {
      setError(String(e));
    }
  };

  const minify = () => {
    setError("");
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
    } catch (e) {
      setError(String(e));
    }
  };

  const validate = () => {
    setError("");
    try {
      JSON.parse(input);
      setOutput("✓ Valid JSON");
    } catch (e) {
      setError(String(e));
    }
  };

  return (
    <div>
      <div className="mb-4">
        <label className="mb-1.5 block text-xs font-medium text-text-secondary">
          Input JSON
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={10}
          className="w-full rounded-lg border border-border-light bg-base p-3.5 text-sm font-mono focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y text-text-primary placeholder-text-muted"
          placeholder='{"name": "John", "age": 30}'
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={format}
          className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          Format
        </button>
        <button
          onClick={minify}
          className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          Minify
        </button>
        <button
          onClick={validate}
          className="rounded-lg border border-border-light px-4 py-2 text-xs font-medium text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
        >
          Validate
        </button>
        <button
          onClick={() => {
            setInput("");
            setOutput("");
            setError("");
          }}
          className="rounded-lg border border-border-light px-4 py-2 text-xs font-medium text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
        >
          Clear
        </button>
        <button
          onClick={() =>
            setInput(
              '{"name":"John","age":30,"city":"New York","hobbies":["reading","coding","hiking"]}',
            )
          }
          className="rounded-lg border border-border-light px-4 py-2 text-xs font-medium text-text-secondary transition-colors hover:bg-hover hover:text-text-primary"
        >
          Sample
        </button>
      </div>

      {output && (
        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-medium text-text-secondary">
              Output
            </label>
            <button
              onClick={() => copy(output)}
              className="text-[11px] text-accent transition-colors hover:text-accent-hover"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <pre className="w-full rounded-lg border border-border-light bg-base p-3.5 text-sm font-mono whitespace-pre-wrap overflow-auto max-h-72 text-text-primary">
            {output}
          </pre>
        </div>
      )}

      {error && (
        <div className="mt-3 rounded-lg border border-error/20 bg-error/5 px-3.5 py-2.5 text-xs text-error font-mono">
          {error}
        </div>
      )}
    </div>
  );
}
