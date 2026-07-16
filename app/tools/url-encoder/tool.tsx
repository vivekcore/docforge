"use client";

import { useState } from "react";
import { useCopy } from "../tool-client";

export default function UrlEncoderTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const { copied, copy } = useCopy();

  const encode = () => {
    setError("");
    try {
      setOutput(encodeURIComponent(input));
    } catch (e) {
      setError(String(e));
    }
  };

  const decode = () => {
    setError("");
    try {
      setOutput(decodeURIComponent(input));
    } catch (e) {
      setError(String(e));
    }
  };

  return (
    <>
      <div className="mb-4">
        <label className="mb-1.5 block text-sm text-text-secondary">Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} rows={8}
          className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y"
          placeholder="Enter text to URL-encode or decode..."
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={encode} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors">Encode</button>
        <button onClick={decode} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors">Decode</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
      </div>

      {output && (
        <div className="mt-6">
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm text-text-secondary">Output</label>
            <button onClick={() => copy(output)} className="text-xs text-text-secondary hover:underline">{copied ? "Copied!" : "Copy"}</button>
          </div>
          <textarea value={output} readOnly rows={8}
            className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono resize-y"
          />
        </div>
      )}

      {error && <div className="mt-4 text-sm text-text-secondary bg-raised rounded-lg p-3">{error}</div>}
    </>
  );
}
