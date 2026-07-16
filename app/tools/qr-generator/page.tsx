"use client";

import { useState, useEffect, useRef } from "react";

const sizeMap = { small: 200, medium: 300, large: 400 } as const;

export default function QrGeneratorPage() {
  const [text, setText] = useState("");
  const [size, setSize] = useState<"small" | "medium" | "large">("medium");
  const [qrUrl, setQrUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const QRCode = await import("qrcode");
      const url = await QRCode.toDataURL(text, { width: sizeMap[size], margin: 2 });
      setQrUrl(url);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  };

  const download = () => {
    if (!qrUrl) return;
    const a = document.createElement("a");
    a.href = qrUrl;
    a.download = "qrcode.png";
    a.click();
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">QR Code Generator</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Generate QR codes for URLs, text, and more</p>
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8">
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Text or URL</label>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="https://example.com"
          className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
        />

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Size</label>
          <div className="flex gap-2">
            {(["small", "medium", "large"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${size === s ? "bg-indigo-600 text-white dark:text-black" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"}`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <button onClick={generate} disabled={loading || !text.trim()} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            {loading ? "Generating..." : "Generate"}
          </button>
          <button onClick={() => { setText(""); setQrUrl(""); setSize("medium"); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
        </div>

        {qrUrl && (
          <div className="mt-8 flex flex-col items-center gap-4">
            <img src={qrUrl} alt="QR Code" className="rounded-xl border border-gray-200 dark:border-gray-700" style={{ width: sizeMap[size], height: sizeMap[size] }} />
            <button onClick={download} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Download PNG</button>
          </div>
        )}
      </div>
    </div>
  );
}
