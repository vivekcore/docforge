"use client";

import { useState } from "react";
import { useFileUpload } from "../tool-client";

export default function PdfToWordPage() {
  const [mode, setMode] = useState<"docx-html" | "pdf-text">("docx-html");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const docx = useFileUpload(".docx,.doc");
  const pdf = useFileUpload(".pdf");

  const convert = async () => {
    setError("");
    setOutput("");
    const f = mode === "docx-html" ? docx.file : pdf.file;
    if (!f) { setError("Please select a file first."); return; }
    setLoading(true);
    try {
      if (mode === "docx-html") {
        const mammoth = await import("mammoth");
        const buf = await f.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer: buf });
        setOutput(result.value);
      } else {
        const pdfjsLib = await import("pdfjs-dist");
        const buf = await f.arrayBuffer();
        const pdfDoc = await pdfjsLib.getDocument({ data: buf }).promise;
        let text = "";
        for (let i = 1; i <= pdfDoc.numPages; i++) {
          const page = await pdfDoc.getPage(i);
          const content = await page.getTextContent();
          text += content.items.map((item: any) => item.str).join(" ") + "\n\n";
        }
        setOutput(text.trim());
      }
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = mode === "docx-html" ? "converted.html" : "extracted.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">PDF ↔ Word</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Convert between PDF and Word documents</p>
      </div>

      <div className="mb-6 flex gap-2">
        <button onClick={() => { setMode("docx-html"); setOutput(""); setError(""); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === "docx-html" ? "bg-indigo-600 text-white dark:text-black" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>DOCX → HTML</button>
        <button onClick={() => { setMode("pdf-text"); setOutput(""); setError(""); }} className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${mode === "pdf-text" ? "bg-indigo-600 text-white dark:text-black" : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"}`}>PDF → Text</button>
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8">
        {mode === "docx-html" ? <docx.FileInput /> : <pdf.FileInput />}
        <div
          onClick={() => (mode === "docx-html" ? docx : pdf).trigger()}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 p-8 text-center transition-colors hover:border-gray-600 hover:bg-gray-100/50 dark:hover:bg-gray-800/30"
          {...(mode === "docx-html" ? docx.dropHandlers : pdf.dropHandlers)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {mode === "docx-html"
              ? (docx.file ? docx.file.name : "Click or drop a .docx file")
              : (pdf.file ? pdf.file.name : "Click or drop a PDF file")}
          </p>
        </div>

        {output && (
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Output</label>
              <button onClick={handleDownload} className="rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-gray-800 transition-colors">Download</button>
            </div>
            <div className="max-h-96 overflow-auto rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4 text-sm whitespace-pre-wrap font-mono">
              {output}
            </div>
          </div>
        )}

        {error && <div className="mt-4 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 rounded-lg p-3">{error}</div>}

        <div className="mt-4 flex gap-2">
          <button onClick={convert} disabled={loading || (!docx.file && !pdf.file)} className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            {loading ? "Converting..." : "Convert"}
          </button>
          <button onClick={() => { setOutput(""); setError(""); docx.setFile(null); pdf.setFile(null); }} className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Clear</button>
        </div>
      </div>
    </div>
  );
}
