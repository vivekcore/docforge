"use client";

import { useState, useMemo } from "react";

interface Match {
  index: number;
  text: string;
}

export default function RegexTesterTool() {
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
    <>
      <div className="mb-4 grid gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Pattern</label>
          <input value={pattern} onChange={e => setPattern(e.target.value)} placeholder="/expression/"
            className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono focus:border-accent focus:ring-1 focus:ring-accent outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-text-secondary">Flags</label>
          <input value={flags} onChange={e => setFlags(e.target.value)} placeholder="gimsu"
            className="w-28 rounded-lg border border-border-light bg-base p-4 text-sm font-mono focus:border-accent focus:ring-1 focus:ring-accent outline-none"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="mb-1.5 block text-sm text-text-secondary">Test Text</label>
        <textarea value={testText} onChange={e => setTestText(e.target.value)} rows={10}
          className="w-full rounded-lg border border-border-light bg-base p-4 text-sm font-mono focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y"
          placeholder="Enter text to test the regex against..."
        />
      </div>

      {error && <div className="mt-2 text-sm text-text-secondary bg-raised rounded-lg p-3">{error}</div>}

      {pattern && !error && (
        <div className="mt-4">
          <div className="mb-2 text-sm text-text-secondary">
            Matches: <span className="text-text-primary">{matches.length}</span>
          </div>
          {matches.length > 0 && (
            <div className="rounded-lg border border-border-light bg-base p-4 text-sm font-mono whitespace-pre-wrap overflow-auto max-h-96">
              {matches.map((m, i) => (
                <div key={i} className="flex gap-4 py-1 border-b border-border-light last:border-0">
                  <span className="text-text-muted shrink-0 w-12">#{i + 1}</span>
                  <span className="text-text-muted shrink-0 w-16">pos {m.index}</span>
                  <span className="text-text-primary break-all">{m.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button onClick={() => { setPattern(""); setFlags(""); setTestText(""); setError(""); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
      </div>
    </>
  );
}
