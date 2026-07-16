"use client";

import { useState } from "react";
import { useCopy } from "../tool-client";

export default function JsonFormatterPage() {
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
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">JSON Formatter</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Format, validate, and beautify JSON data</p>
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Input JSON</label>
        <textarea value={input} onChange={e => setInput(e.target.value)} rows={12}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y"
          placeholder='{"name": "John", "age": 30}'
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={format} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Format</button>
        <button onClick={minify} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Minify</button>
        <button onClick={validate} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Validate</button>
        <button onClick={() => { setInput(""); setOutput(""); setError(""); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
      </div>

      {output && (
        <div className="mt-6">
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Output</label>
            <button onClick={() => copy(output)} className="text-xs text-gray-700 dark:text-gray-300 hover:underline">{copied ? "Copied!" : "Copy"}</button>
          </div>
          <pre className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 text-sm font-mono whitespace-pre-wrap overflow-auto max-h-96">{output}</pre>
        </div>
      )}

      {error && <div className="mt-4 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 rounded-lg p-3">{error}</div>}

      <div className="mt-4 flex gap-4">
        <button onClick={() => setInput('{"name":"John","age":30,"city":"New York","hobbies":["reading","coding","hiking"]}')} className="text-xs text-gray-700 dark:text-gray-300 hover:underline">Sample JSON</button>
      </div>
    </div>
  );
}
