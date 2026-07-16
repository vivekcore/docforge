"use client";

import { useState, useRef, useEffect } from "react";
import { useFileUpload, formatBytes } from "../tool-client";

export default function ImageCompressPage() {
  const { file, setFile, inputRef, trigger, dropHandlers, FileInput } = useFileUpload(".png,.jpg,.jpeg,.webp");
  const [quality, setQuality] = useState(80);
  const [originalUrl, setOriginalUrl] = useState("");
  const [compressedUrl, setCompressedUrl] = useState("");
  const [compressedSize, setCompressedSize] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setOriginalUrl(url);
      setCompressedUrl("");
      setCompressedSize(0);
      return () => URL.revokeObjectURL(url);
    } else {
      setOriginalUrl("");
    }
  }, [file]);

  const compress = () => {
    if (!file) return;
    setLoading(true);
    const img = new Image();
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
          }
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
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Image Compressor</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Reduce image file size while maintaining quality</p>
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8">
        <FileInput />
        <div
          onClick={trigger}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 p-8 text-center transition-colors hover:border-gray-600 hover:bg-gray-100/50 dark:hover:bg-gray-800/30"
          {...dropHandlers}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {file ? file.name : "Click or drop an image (PNG, JPG, WebP)"}
          </p>
          {file && <p className="text-xs text-gray-400">{formatBytes(file.size)}</p>}
        </div>

        {originalUrl && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">Original ({formatBytes(file?.size || 0)})</label>
              <img src={originalUrl} alt="Original" className="max-h-64 w-full rounded-xl border border-gray-200 dark:border-gray-700 object-contain bg-gray-50 dark:bg-gray-800" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                {compressedUrl ? `Compressed (${formatBytes(compressedSize)})` : "Compressed"}
              </label>
              {compressedUrl ? (
                <img src={compressedUrl} alt="Compressed" className="max-h-64 w-full rounded-xl border border-gray-200 dark:border-gray-700 object-contain bg-gray-50 dark:bg-gray-800" />
              ) : (
                <div className="flex h-64 items-center justify-center rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-sm text-gray-400">Compressed preview</div>
              )}
            </div>
          </div>
        )}

        {file && (
          <div className="mt-6">
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Quality: {quality}%
            </label>
            <input
              type="range"
              min="1"
              max="100"
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="mt-6 flex gap-2">
              <button onClick={compress} disabled={loading} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                {loading ? "Compressing..." : "Compress"}
              </button>
              {compressedUrl && (
                <button onClick={download} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">Download</button>
              )}
              <button onClick={() => { setFile(null); setCompressedUrl(""); setCompressedSize(0); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
