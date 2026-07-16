"use client";

import { useState } from "react";

const sizeMap = { small: 200, medium: 300, large: 400 } as const;

export default function QrGeneratorTool() {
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
    <>
      <div className="rounded-lg border border-border-light bg-raised p-8">
        <label className="mb-1.5 block text-sm text-text-secondary">Text or URL</label>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="https://example.com"
          className="w-full rounded-lg border border-border-light bg-base p-4 text-sm focus:border-accent focus:ring-1 focus:ring-accent outline-none"
        />

        <div className="mt-4">
          <label className="mb-1.5 block text-sm text-text-secondary">Size</label>
          <div className="flex gap-2">
            {(["small", "medium", "large"] as const).map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${size === s ? "bg-accent text-white" : "bg-hover text-text-secondary hover:bg-accent-subtle"}`}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex gap-2">
          <button onClick={generate} disabled={loading || !text.trim()} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            {loading ? "Generating..." : "Generate"}
          </button>
          <button onClick={() => { setText(""); setQrUrl(""); setSize("medium"); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
        </div>

        {qrUrl && (
          <div className="mt-8 flex flex-col items-center gap-4">
            <img src={qrUrl} alt="QR Code" className="rounded-lg border border-border-light" style={{ width: sizeMap[size], height: sizeMap[size] }} />
            <button onClick={download} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors">Download PNG</button>
          </div>
        )}
      </div>
    </>
  );
}
