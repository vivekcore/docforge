"use client";

import { useState, useMemo } from "react";

interface Stats {
  words: number;
  chars: number;
  charsNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTime: string;
  speakingTime: string;
}

function computeStats(text: string): Stats {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, "").length;
  const sentences = trimmed ? (trimmed.match(/[.!?]+/g) || []).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(p => p.trim()).length : 0;
  const readingMinutes = words / 200;
  const speakingMinutes = words / 150;

  const fmt = (m: number) => {
    if (m < 1) return `${Math.round(m * 60)} sec`;
    const min = Math.floor(m);
    const sec = Math.round((m - min) * 60);
    return sec > 0 ? `${min} min ${sec} sec` : `${min} min`;
  };

  return {
    words, chars, charsNoSpaces, sentences, paragraphs,
    readingTime: fmt(readingMinutes),
    speakingTime: fmt(speakingMinutes),
  };
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-lg border border-border-light bg-base p-4">
      <div className="text-xs text-text-muted uppercase tracking-wide">{label}</div>
      <div className="mt-1 text-xl font-semibold text-text-primary">{value}</div>
    </div>
  );
}

export default function WordCounterTool() {
  const [input, setInput] = useState("");
  const stats = useMemo(() => computeStats(input), [input]);

  return (
    <>
      <div className="mb-6">
        <textarea value={input} onChange={e => setInput(e.target.value)} rows={12}
          className="w-full rounded-lg border border-border-light bg-base p-4 text-sm focus:border-accent focus:ring-1 focus:ring-accent outline-none resize-y"
          placeholder="Type or paste your text here..."
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        <StatCard label="Words" value={stats.words} />
        <StatCard label="Characters" value={stats.chars} />
        <StatCard label="Characters (no spaces)" value={stats.charsNoSpaces} />
        <StatCard label="Sentences" value={stats.sentences} />
        <StatCard label="Paragraphs" value={stats.paragraphs} />
        <StatCard label="Reading Time" value={stats.readingTime} />
        <StatCard label="Speaking Time" value={stats.speakingTime} />
      </div>

      <div className="mt-4 flex gap-2">
        <button onClick={() => { setInput(""); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
      </div>
    </>
  );
}
