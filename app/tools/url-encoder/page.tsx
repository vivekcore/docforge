"use client";

import { useState } from "react";
import { useCopy } from "../tool-client";

export default function UrlEncoderPage() {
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
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">URL Encode/Decode</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Encode or decode URLs and query parameters</p>
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Input</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} rows={8}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y"
          placeholder="Enter text to URL-encode or decode..."
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={encode} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Encode</button>
        <button onClick={decode} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Decode</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
      </div>

      {output && (
        <div className="mt-6">
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Output</label>
            <button onClick={() => copy(output)} className="text-xs text-gray-700 dark:text-gray-300 hover:underline">{copied ? "Copied!" : "Copy"}</button>
          </div>
          <textarea value={output} readOnly rows={8}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 text-sm font-mono resize-y"
          />
        </div>
      )}

      {error && <div className="mt-4 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 rounded-lg p-3">{error}</div>}
    </div>
  );
}
