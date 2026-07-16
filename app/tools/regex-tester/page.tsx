"use client";

import { useState, useMemo } from "react";

interface Match {
  index: number;
  text: string;
}

export default function RegexTesterPage() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("");
  const [testText, setTestText] = useState("");
  const [error, setError] = useState("");

  const matches = useMemo((): Match[] => {
    setError("");
    if (!pattern) return [];
    try {
      const regex = new RegExp(pattern, flags);
      const found: Match[] = [];
      let m: RegExpExecArray | null;
      let lastIndex = 0;
      while ((m = regex.exec(testText)) !== null) {
        found.push({ index: m.index, text: m[0] });
        if (m.index === regex.lastIndex) regex.lastIndex++;
      }
      return found;
    } catch (e) {
      setError(String(e));
      return [];
    }
  }, [pattern, flags, testText]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Regex Tester</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Test regular expressions against text in real-time</p>
      </div>

      <div className="mb-4 grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Pattern</label>
          <input value={pattern} onChange={e => setPattern(e.target.value)} placeholder="/expression/"
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Flags</label>
          <input value={flags} onChange={e => setFlags(e.target.value)} placeholder="gimsu"
            className="w-28 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Test Text</label>
        <textarea value={testText} onChange={e => setTestText(e.target.value)} rows={10}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y"
          placeholder="Enter text to test the regex against..."
        />
      </div>

      {error && <div className="mt-2 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 rounded-lg p-3">{error}</div>}

      {pattern && !error && (
        <div className="mt-4">
          <div className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Matches: <span className="text-gray-700 dark:text-gray-300">{matches.length}</span>
          </div>
          {matches.length > 0 && (
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 text-sm font-mono whitespace-pre-wrap overflow-auto max-h-96">
              {matches.map((m, i) => (
                <div key={i} className="flex gap-4 py-1 border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <span className="text-gray-400 shrink-0 w-12">#{i + 1}</span>
                  <span className="text-gray-400 shrink-0 w-16">pos {m.index}</span>
                  <span className="text-gray-900 dark:text-gray-100 break-all">{m.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button onClick={() => { setPattern(""); setFlags(""); setTestText(""); setError(""); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
      </div>
    </div>
  );
}
