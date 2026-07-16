"use client";

import { useState } from "react";
import { useFileUpload, formatBytes } from "../tool-client";
import JSZip from "jszip";

interface PageImage {
  index: number;
  dataUrl: string;
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, data] = dataUrl.split(",");
  const mime = header.match(/:(.*?);/)![1];
  const binary = atob(data);
  const arr = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) arr[i] = binary.charCodeAt(i);
  return new Blob([arr], { type: mime });
}

export default function PdfToJpgPage() {
  const { file, setFile, inputRef, trigger, dropHandlers, FileInput } = useFileUpload(".pdf");
  const [pages, setPages] = useState<PageImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const convert = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setPages([]);
    try {
      const pdfjsLib = await import("pdfjs-dist");
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
        "pdfjs-dist/build/pdf.worker.min.mjs",
        import.meta.url,
      ).toString();

      const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      const results: PageImage[] = [];

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d")!;
        await page.render({ canvas, canvasContext: ctx, viewport }).promise;
        results.push({ index: i, dataUrl: canvas.toDataURL("image/jpeg", 0.92) });
      }

      setPages(results);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  const downloadAll = async () => {
    if (pages.length === 0) return;
    const zip = new JSZip();
    for (const p of pages) {
      zip.file(`page-${p.index}.jpg`, dataUrlToBlob(p.dataUrl));
    }
    const blob = await zip.generateAsync({ type: "blob" });
    downloadBlob(blob, "pdf-pages.zip");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">PDF to JPG</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Convert PDF pages to JPG images.</p>
      </div>

      <div
        {...dropHandlers}
        onClick={trigger}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-10 text-center transition-colors ${
          file
            ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30"
            : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
        }`}
      >
        <FileInput />
        {file ? (
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{file.name}</p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{formatBytes(file.size)}</p>
            <p className="mt-2 text-xs text-gray-700 dark:text-gray-300">Click or drop to change file</p>
          </div>
        ) : (
          <>
            <svg className="mx-auto h-10 w-10 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">Drop a PDF here or click to browse</p>
            <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">Only PDF files are accepted</p>
          </>
        )}
      </div>

      <div className="mt-6 flex gap-2">
        <button onClick={convert} disabled={!file || loading}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Converting..." : "Convert to JPG"}
        </button>
        <button onClick={() => { setFile(null); setPages([]); setError(""); }}
          className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Clear
        </button>
      </div>

      {error && <div className="mt-4 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 rounded-xl p-3">{error}</div>}

      {pages.length > 0 && (
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {pages.length} page{pages.length !== 1 ? "s" : ""} converted
            </p>
            <button onClick={downloadAll}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800 transition-colors"
            >
              Download All as ZIP
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p) => (
              <div key={p.index} className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 overflow-hidden">
                <img src={p.dataUrl} alt={`Page ${p.index}`} className="w-full" />
                <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 px-3 py-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">Page {p.index}</span>
                  <a
                    href={p.dataUrl}
                    download={`page-${p.index}.jpg`}
                    className="text-xs text-gray-700 dark:text-gray-300 hover:underline"
                  >
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
