"use client";

import { openPdf } from "../pdf";
import { useState } from "react";
import { useFileUpload } from "../tool-client";

export default function PdfToWordTool() {
  const [mode, setMode] = useState<"docx-html" | "pdf-text">("docx-html");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function reset() {
    setOutput("");
    setError("");
  }
  const docx = useFileUpload(".docx", reset);
  const pdf = useFileUpload(".pdf", reset);

  const convert = async () => {
    setError("");
    setOutput("");
    const f = mode === "docx-html" ? docx.file : pdf.file;
    if (!f) {
      setError("Please select a file first.");
      return;
    }
    setLoading(true);
    try {
      if (mode === "docx-html") {
        const mammoth = await import("mammoth");
        const buf = await f.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer: buf });
        setOutput(result.value);
      } else {
        const pdfDoc = await openPdf(f);
        try {
          let text = "";
          for (let i = 1; i <= pdfDoc.numPages; i++) {
            const page = await pdfDoc.getPage(i);
            const content = await page.getTextContent();
            text += content.items.map((item) => ("str" in item ? item.str : "")).join(" ") + "\n\n";
          }
          setOutput(text.trim());
          if (!text.trim()) setError("No selectable text found. Scanned pages need OCR.");
        } finally {
          await pdfDoc.loadingTask.destroy();
        }
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: mode === "pdf-text" ? "text/plain" : "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = mode === "docx-html" ? "converted.html" : "extracted.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="mb-6 flex gap-2">
        <button
          disabled={loading}
          onClick={() => {
            setMode("docx-html");
            setOutput("");
            setError("");
          }}
          className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${mode === "docx-html" ? "bg-accent text-white" : "bg-hover text-text-secondary hover:bg-accent-subtle"}`}
        >
          DOCX → HTML
        </button>
        <button
          disabled={loading}
          onClick={() => {
            setMode("pdf-text");
            setOutput("");
            setError("");
          }}
          className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${mode === "pdf-text" ? "bg-accent text-white" : "bg-hover text-text-secondary hover:bg-accent-subtle"}`}
        >
          PDF → Text
        </button>
      </div>

      <div className="rounded-lg border border-border-light bg-raised p-3 sm:p-8">
        {mode === "docx-html" ? <docx.FileInput /> : <pdf.FileInput />}
        <div
          inert={loading}
          onClick={() => (mode === "docx-html" ? docx : pdf).trigger()}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border-light p-8 text-center transition-colors hover:border-accent hover:bg-accent-subtle"
          {...(mode === "docx-html" ? docx.dropHandlers : pdf.dropHandlers)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
            />
          </svg>
          <p className="text-sm text-text-secondary">
            {mode === "docx-html"
              ? docx.file
                ? docx.file.name
                : "Click or drop a .docx file"
              : pdf.file
                ? pdf.file.name
                : "Click or drop a PDF file"}
          </p>
        </div>

        {output && (
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm text-text-secondary">Output</label>
              <button
                onClick={handleDownload}
                className="rounded-lg bg-accent px-4 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                Download
              </button>
            </div>
            <div className="max-h-96 overflow-auto rounded-lg border border-border-light bg-base p-4 text-sm break-all whitespace-pre-wrap font-mono">
              {output}
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 text-sm text-text-secondary bg-raised rounded-lg p-3">{error}</div>
        )}

        <div className="mt-4 flex gap-2">
          <button
            onClick={convert}
            disabled={loading || !(mode === "docx-html" ? docx.file : pdf.file)}
            className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Converting..." : "Convert"}
          </button>
          <button
            disabled={loading}
            onClick={() => {
              setOutput("");
              setError("");
              docx.setFile(null);
              pdf.setFile(null);
            }}
            className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors"
          >
            Clear
          </button>
        </div>
      </div>
    </>
  );
}
