"use client";

import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { useFileUpload } from "../tool-client";
import { openPdf } from "../pdf";
import { parsePages } from "./pages";

function Preview({ pdf, page }: { pdf: PDFDocumentProxy; page: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let disposed = false;
    let cancel: (() => void) | undefined;
    pdf
      .getPage(page)
      .then((p) => {
        const el = canvas.current;
        if (!el || disposed) return;
        const size = p.getViewport({ scale: 1 });
        const viewport = p.getViewport({ scale: 320 / Math.max(size.width, size.height) });
        el.width = viewport.width;
        el.height = viewport.height;
        const job = p.render({ canvas: el, viewport });
        cancel = () => job.cancel();
        return job.promise;
      })
      .catch(() => {
        if (!disposed && canvas.current) canvas.current.hidden = true;
      });
    return () => {
      disposed = true;
      cancel?.();
    };
  }, [pdf, page]);
  return <canvas ref={canvas} className="mx-auto h-32 w-full object-contain" aria-hidden="true" />;
}

const batch = 12;
const button = "rounded-lg border border-border px-4 py-2 text-sm hover:bg-hover disabled:opacity-40";
export default function PdfSplitTool() {
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [range, setRange] = useState("");
  const [start, setStart] = useState(1);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const { file, setFile, trigger, dropHandlers, FileInput } = useFileUpload(".pdf", reset);
  function reset() {
    setPdf(undefined);
    setRange("");
    setStart(1);
    setError("");
  }
  useEffect(() => {
    if (!file) return;
    let disposed = false;
    const task = openPdf(file);
    task
      .then((doc) => {
        if (disposed) return;
        setPdf(doc);
        setRange("1-" + doc.numPages);
      })
      .catch(() => {
        if (!disposed) setError("Could not open this file. Choose a readable, unlocked PDF.");
      });
    return () => {
      disposed = true;
      task.then((doc) => doc.loadingTask.destroy()).catch(() => {});
    };
  }, [file]);

  const count = pdf?.numPages ?? 0;
  const selected = new Set(parsePages(range, count));
  function toggle(n: number) {
    const next = new Set(selected);
    if (next.has(n)) next.delete(n);
    else next.add(n);
    setRange([...next].sort((a, b) => a - b).join(", "));
  }

  async function download(separate: boolean) {
    if (!file || !selected.size) return;
    setBusy("Preparing…");
    setError("");
    try {
      const { PDFDocument } = await import("pdf-lib");
      const source = await PDFDocument.load(await file.arrayBuffer());
      async function extract(pages: number[]) {
        const dest = await PDFDocument.create();
        const copied = await dest.copyPages(
          source,
          pages.map((n) => n - 1),
        );
        copied.forEach((p) => dest.addPage(p));
        return dest.save();
      }
      let blob: Blob;
      if (separate) {
        const Zip = (await import("jszip")).default;
        const zip = new Zip();
        let i = 0;
        for (const n of selected) {
          setBusy("Extracting " + ++i + " of " + selected.size);
          zip.file("page-" + String(n).padStart(String(count).length, "0") + ".pdf", await extract([n]));
        }
        blob = await zip.generateAsync({ type: "blob" });
      } else {
        blob = new Blob([new Uint8Array(await extract([...selected]))], { type: "application/pdf" });
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = file.name.replace(/\.pdf$/i, "") + "-pages." + (separate ? "zip" : "pdf");
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    } catch {
      setError("Export failed. Try fewer pages or an unlocked PDF.");
    } finally {
      setBusy("");
    }
  }

  return (
    <>
      <div inert={!!busy}>
        <FileInput />
        <div
          {...dropHandlers}
          onClick={trigger}
          className="cursor-pointer rounded-xl border-2 border-dashed border-border bg-base p-6 text-center hover:border-accent"
        >
          <strong className="break-all">{file?.name ?? "Drop a PDF here or browse files"}</strong>
          <p className="mt-1 text-sm text-text-secondary">
            {!file
              ? "Processed on this device"
              : pdf
                ? count + " pages · Click to replace"
                : error
                  ? "Choose another file"
                  : "Reading pages…"}
          </p>
        </div>
        {file && (
          <button
            className="mt-3 text-sm text-accent"
            onClick={() => {
              reset();
              setFile(null);
            }}
          >
            Remove file
          </button>
        )}
        {pdf && (
          <>
            <div className="my-5 flex flex-wrap items-end gap-2">
              <label className="min-w-0 flex-auto text-sm">
                Pages to extract
                <input
                  className="mt-2 block w-full rounded-lg border border-border p-2"
                  value={range}
                  onChange={(e) => setRange(e.target.value)}
                  placeholder="1-3, 5"
                />
              </label>
              <button className={button} onClick={() => setRange("1-" + count)}>
                All
              </button>
              <button className={button} onClick={() => setRange("")}>
                None
              </button>
            </div>
            {!selected.size && (
              <p role="alert" className="mb-4 text-error">
                Select pages or enter valid ascending ranges between 1 and {count}.
              </p>
            )}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {Array.from({ length: Math.min(batch, count - start + 1) }, (_, i) => start + i).map(
                (n) => (
                  <button
                    key={n}
                    aria-label={"Page " + n}
                    aria-pressed={selected.has(n)}
                    onClick={() => toggle(n)}
                    className="rounded-lg border-2 border-border-light p-2 text-sm aria-pressed:border-accent aria-pressed:bg-accent-subtle"
                  >
                    <Preview pdf={pdf} page={n} />
                    {selected.has(n) && "✓ "}Page {n}
                  </button>
                ),
              )}
            </div>
            {count > batch && (
              <div className="mt-4 flex justify-between">
                <button
                  className={button}
                  disabled={start === 1}
                  onClick={() => setStart(start - batch)}
                >
                  Previous
                </button>
                <button
                  className={button}
                  disabled={start + batch > count}
                  onClick={() => setStart(start + batch)}
                >
                  Next
                </button>
              </div>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="mr-auto text-sm">
                {selected.size} of {count} selected
              </span>
              <button className={button} disabled={!selected.size} onClick={() => download(true)}>
                Separate PDFs (.zip)
              </button>
              <button
                className="rounded-lg bg-accent px-4 py-2 text-sm text-white disabled:opacity-40"
                disabled={!selected.size}
                onClick={() => download(false)}
              >
                Download PDF
              </button>
            </div>
          </>
        )}
      </div>
      <p role="status">{busy}</p>
      {error && (
        <p role="alert" className="mt-3 text-error">
          {error}
        </p>
      )}
    </>
  );
}
