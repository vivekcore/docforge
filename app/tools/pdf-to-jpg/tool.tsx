"use client";
import { openPdf } from "../pdf";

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

export default function PdfToJpgTool() {
  const [pages, setPages] = useState<PageImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { file, setFile, trigger, dropHandlers, FileInput } = useFileUpload(".pdf", () => {
    setPages([]);
    setError("");
  });

  const convert = async () => {
    if (!file) return;
    setLoading(true);
    setError("");
    setPages([]);
    try {
      const pdf = await openPdf(file);
      try {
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
      } finally {
        await pdf.loadingTask.destroy();
      }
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
    <>
      <div
        inert={loading}
        {...dropHandlers}
        onClick={trigger}
        className={`cursor-pointer rounded-lg border-2 border-dashed p-10 text-center transition-colors ${
          file ? "border-accent bg-accent-subtle" : "border-border-light hover:border-accent"
        }`}
      >
        <FileInput />
        {file ? (
          <div>
            <p className="text-sm font-medium text-text-primary">{file.name}</p>
            <p className="mt-1 text-xs text-text-muted">{formatBytes(file.size)}</p>
            <p className="mt-2 text-xs text-text-secondary">Click or drop to change file</p>
          </div>
        ) : (
          <>
            <svg
              className="mx-auto h-10 w-10 text-text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
            <p className="mt-3 text-sm text-text-secondary">Drop a PDF here or click to browse</p>
            <p className="mt-1 text-xs text-text-muted">Only PDF files are accepted</p>
          </>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={convert}
          disabled={!file || loading}
          className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Converting..." : "Convert to JPG"}
        </button>
        <button
          disabled={loading}
          onClick={() => {
            setFile(null);
            setPages([]);
            setError("");
          }}
          className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors"
        >
          Clear
        </button>
      </div>

      {error && <div className="mt-4 text-sm text-text-secondary bg-raised rounded-lg p-3">{error}</div>}

      {pages.length > 0 && (
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap gap-2 items-center justify-between">
            <p className="text-sm font-medium text-text-secondary">
              {pages.length} page{pages.length !== 1 ? "s" : ""} converted
            </p>
            <button
              onClick={downloadAll}
              className="rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              Download All as ZIP
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map((p) => (
              <div
                key={p.index}
                className="rounded-lg border border-border-light bg-base overflow-hidden"
              >
                <img src={p.dataUrl} alt={`Page ${p.index}`} className="w-full" />
                <div className="flex items-center justify-between border-t border-border-light px-3 py-2">
                  <span className="text-xs text-text-muted">Page {p.index}</span>
                  <a
                    href={p.dataUrl}
                    download={`page-${p.index}.jpg`}
                    className="text-xs text-text-secondary hover:underline"
                  >
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
