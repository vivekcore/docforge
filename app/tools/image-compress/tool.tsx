"use client";

import { useState, useEffect } from "react";
import { useFileUpload, formatBytes } from "../tool-client";

export default function ImageCompressTool() {
  const [quality, setQuality] = useState(80);
  const [originalUrl, setOriginalUrl] = useState("");
  const [compressedUrl, setCompressedUrl] = useState("");
  const [compressedSize, setCompressedSize] = useState(0);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const { file, setFile, trigger, dropHandlers, FileInput } = useFileUpload(".png,.jpg,.jpeg,.webp", next => {
    setOriginalUrl(URL.createObjectURL(next));
    setCompressedUrl("");
    setError("");
  });

  useEffect(() => () => URL.revokeObjectURL(originalUrl), [originalUrl]);
  useEffect(() => () => URL.revokeObjectURL(compressedUrl), [compressedUrl]);

  const compress = () => {
    if (!file) return;
    setLoading(true);
    const img = new Image();
    setError("");
    img.onerror = () => { setError("Choose a readable PNG, JPG or WebP image."); setLoading(false); };
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const mimeType = file.type === "image/png" ? "image/jpeg" : "image/webp";
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            setCompressedUrl(url);
            setCompressedSize(blob.size);
          } else setError("Image could not be compressed.");
          setLoading(false);
        },
        mimeType,
        quality / 100
      );
    };
    img.src = originalUrl;
  };

  const download = () => {
    if (!compressedUrl) return;
    const a = document.createElement("a");
    a.href = compressedUrl;
    const ext = file?.type === "image/png" ? "jpg" : "webp";
    a.download = `compressed.${ext}`;
    a.click();
  };

  return (
    <>
      <div inert={loading} className="rounded-lg border border-border-light bg-raised p-3 sm:p-8">
        <FileInput />
        <div
          onClick={trigger}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border-light p-8 text-center transition-colors hover:border-accent hover:bg-accent-subtle"
          {...dropHandlers}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
          <p className="text-sm text-text-secondary">
            {file ? file.name : "Click or drop an image (PNG, JPG, WebP)"}
          </p>
          {file && <p className="text-xs text-text-muted">{formatBytes(file.size)}</p>}
        </div>

        {error && <p role="alert">{error}</p>}
        {originalUrl && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm text-text-secondary">Original ({formatBytes(file?.size || 0)})</label>
              <img src={originalUrl} alt="Original" className="max-h-64 w-full rounded-lg border border-border-light object-contain bg-base" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm text-text-secondary">
                {compressedUrl ? `Compressed (${formatBytes(compressedSize)})` : "Compressed"}
              </label>
              {compressedUrl ? (
                <img src={compressedUrl} alt="Compressed" className="max-h-64 w-full rounded-lg border border-border-light object-contain bg-base" />
              ) : (
                <div className="flex h-64 items-center justify-center rounded-lg border border-border-light bg-base text-sm text-text-muted">Compressed preview</div>
              )}
            </div>
          </div>
        )}

        {file && (
          <div className="mt-6">
            <label className="mb-1.5 block text-sm text-text-secondary">
              Quality: {quality}%
            </label>
            <input
              type="range"
              min="1"
              max="100"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-accent"
            />
            <div className="mt-6 flex flex-wrap gap-2">
              <button onClick={compress} disabled={loading} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                {loading ? "Compressing..." : "Compress"}
              </button>
              {compressedUrl && (
                <button onClick={download} className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors">Download</button>
              )}
              <button onClick={() => { setFile(null); setOriginalUrl(""); setCompressedUrl(""); setCompressedSize(0); }} className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors">Clear</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
