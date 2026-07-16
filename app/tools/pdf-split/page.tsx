"use client";

import { useState, useEffect } from "react";
import { useFileUpload } from "../tool-client";

function downloadBlob(bytes: Uint8Array, filename: string) {
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function parsePageRange(input: string, max: number): number[] {
  const pages = new Set<number>();
  const parts = input.split(",").map((s) => s.trim());
  for (const part of parts) {
    const range = part.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      const start = Math.max(1, Math.min(Number(range[1]), max));
      const end = Math.min(Number(range[2]), max);
      for (let i = Math.min(start, end); i <= Math.max(start, end); i++) pages.add(i);
    } else {
      const n = Number(part);
      if (n >= 1 && n <= max) pages.add(n);
    }
  }
  return [...pages].sort((a, b) => a - b);
}

export default function PdfSplitPage() {
  const { file, setFile, inputRef, trigger, dropHandlers, FileInput } = useFileUpload(".pdf");
  const [pageCount, setPageCount] = useState(0);
  const [pageInput, setPageInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) { setPageCount(0); return; }
    (async () => {
      try {
        const { PDFDocument } = await import("pdf-lib");
        const pdf = await PDFDocument.load(await file.arrayBuffer());
        setPageCount(pdf.getPageCount());
        setPageInput(`1-${pdf.getPageCount()}`);
      } catch (e) {
        setError(String(e));
      }
    })();
  }, [file]);

  const selectedPages = file ? parsePageRange(pageInput, pageCount) : [];

  const split = async () => {
    if (!file || selectedPages.length === 0) return;
    setLoading(true);
    setError("");
    try {
      const { PDFDocument } = await import("pdf-lib");
      const src = await PDFDocument.load(await file.arrayBuffer());
      const dest = await PDFDocument.create();
      const indices = selectedPages.map((p) => p - 1);
      const copied = await dest.copyPages(src, indices);
      copied.forEach((p) => dest.addPage(p));
      downloadBlob(await dest.save(), "split.pdf");
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Split PDF</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Extract specific pages from a PDF.</p>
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
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{pageCount > 0 ? `${pageCount} page${pageCount !== 1 ? "s" : ""}` : "Loading..."}</p>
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

      {file && pageCount > 0 && (
        <div className="mt-6">
          <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
            Pages to extract <span className="text-xs text-gray-400 dark:text-gray-500">(e.g. 1-3,5,7-9)</span>
          </label>
          <input
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
            placeholder={`1-${pageCount}`}
          />
          <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
            {selectedPages.length} of {pageCount} page{pageCount !== 1 ? "s" : ""} selected
            {selectedPages.length > 0 && selectedPages.length < pageCount && (
              <span> — {selectedPages.join(", ")}</span>
            )}
          </p>
        </div>
      )}

      {error && <div className="mt-4 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 rounded-xl p-3">{error}</div>}

      <div className="mt-6 flex gap-2">
        <button onClick={split} disabled={!file || selectedPages.length === 0 || loading}
          className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Extracting..." : "Extract Pages"}
        </button>
        <button onClick={() => { setFile(null); setPageInput(""); setError(""); }}
          className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
