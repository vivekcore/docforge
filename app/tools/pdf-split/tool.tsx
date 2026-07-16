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

export default function PdfSplitTool() {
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
    <>
      <div
        {...dropHandlers}
        onClick={trigger}
        className={`cursor-pointer rounded-lg border-2 border-dashed p-10 text-center transition-colors ${
          file
            ? "border-accent bg-accent-subtle"
            : "border-border-light hover:border-accent"
        }`}
      >
        <FileInput />
        {file ? (
          <div>
            <p className="text-sm font-medium text-text-primary">{file.name}</p>
            <p className="mt-1 text-xs text-text-muted">{pageCount > 0 ? `${pageCount} page${pageCount !== 1 ? "s" : ""}` : "Loading..."}</p>
            <p className="mt-2 text-xs text-text-secondary">Click or drop to change file</p>
          </div>
        ) : (
          <>
            <svg className="mx-auto h-10 w-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <p className="mt-3 text-sm text-text-secondary">Drop a PDF here or click to browse</p>
            <p className="mt-1 text-xs text-text-muted">Only PDF files are accepted</p>
          </>
        )}
      </div>

      {file && pageCount > 0 && (
        <div className="mt-6">
          <label className="mb-1.5 block text-sm text-text-secondary">
            Pages to extract <span className="text-xs text-text-muted">(e.g. 1-3,5,7-9)</span>
          </label>
          <input
            value={pageInput}
            onChange={(e) => setPageInput(e.target.value)}
            className="w-full rounded-lg border border-border-light bg-base px-4 py-2.5 text-sm focus:border-accent focus:ring-1 focus:ring-accent outline-none"
            placeholder={`1-${pageCount}`}
          />
          <p className="mt-1.5 text-xs text-text-muted">
            {selectedPages.length} of {pageCount} page{pageCount !== 1 ? "s" : ""} selected
            {selectedPages.length > 0 && selectedPages.length < pageCount && (
              <span> — {selectedPages.join(", ")}</span>
            )}
          </p>
        </div>
      )}

      {error && <div className="mt-4 text-sm text-text-secondary bg-raised rounded-lg p-3">{error}</div>}

      <div className="mt-6 flex gap-2">
        <button onClick={split} disabled={!file || selectedPages.length === 0 || loading}
          className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Extracting..." : "Extract Pages"}
        </button>
        <button onClick={() => { setFile(null); setPageInput(""); setError(""); }}
          className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors"
        >
          Clear
        </button>
      </div>
    </>
  );
}
