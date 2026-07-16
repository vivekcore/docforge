"use client";

import { useState, useRef, useEffect } from "react";
import { useFileUpload, formatBytes } from "../tool-client";

interface ZipEntry {
  name: string;
  dir: boolean;
  size: number;
  data: Blob;
}

export default function ZipTool() {
  const [tab, setTab] = useState<"compress" | "extract">("compress");

  const [files, setFiles] = useState<File[]>([]);
  const compressInputRef = useRef<HTMLInputElement>(null);
  const [compressing, setCompressing] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const { file: zipFile, setFile: setZipFile, trigger: triggerZip, dropHandlers: zipDrop, FileInput: ZipInput } = useFileUpload(".zip");
  const [zipEntries, setZipEntries] = useState<ZipEntry[]>([]);
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState("");

  useEffect(() => {
    if (!zipFile) return;
    setExtracting(true);
    setExtractError("");
    (async () => {
      try {
        const JSZip = (await import("jszip")).default;
        const zip = await JSZip.loadAsync(await zipFile.arrayBuffer());
        const entries: ZipEntry[] = [];
        for (const [name, entry] of Object.entries(zip.files)) {
          if (entry.dir) {
            entries.push({ name, dir: true, size: 0, data: new Blob() });
          } else {
            const blob = await entry.async("blob");
            entries.push({ name, dir: false, size: blob.size, data: blob });
          }
        }
        setZipEntries(entries);
      } catch {
        setExtractError("Failed to read ZIP file.");
      }
      setExtracting(false);
    })();
  }, [zipFile]);

  const addFiles = (newFiles: FileList | File[]) => {
    setFiles((prev) => [...prev, ...Array.from(newFiles)]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const downloadBlob = (blob: Blob, name: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const createZip = async () => {
    if (files.length === 0) return;
    setCompressing(true);
    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      for (const file of files) {
        zip.file(file.name, await file.arrayBuffer());
      }
      const blob = await zip.generateAsync({ type: "blob" });
      downloadBlob(blob, "archive.zip");
    } catch {
      /* ignore */
    }
    setCompressing(false);
  };

  return (
    <>
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setTab("compress")}
          className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
            tab === "compress"
              ? "bg-accent text-white"
              : "bg-hover text-text-secondary hover:bg-accent-subtle"
          }`}
        >
          Compress
        </button>
        <button
          onClick={() => setTab("extract")}
          className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
            tab === "extract"
              ? "bg-accent text-white"
              : "bg-hover text-text-secondary hover:bg-accent-subtle"
          }`}
        >
          Extract
        </button>
      </div>

      {tab === "compress" ? (
        <div>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              addFiles(e.dataTransfer.files);
            }}
            onClick={() => compressInputRef.current?.click()}
            className={`rounded-lg border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
              dragOver
                ? "border-accent bg-accent-subtle"
                : "border-border-light hover:border-accent"
            }`}
          >
            <input
              ref={compressInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => e.target.files && addFiles(e.target.files)}
            />
            <p className="text-sm text-text-secondary">
              Drop files here or click to browse
            </p>
          </div>

          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              {files.map((f, i) => (
                <div
                  key={`${f.name}-${i}`}
                  className="rounded-lg border border-border-light bg-base p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <svg
                      className="h-5 w-5 shrink-0 text-text-muted"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-text-primary truncate">
                        {f.name}
                      </p>
                      <p className="text-xs text-text-muted">
                        {formatBytes(f.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(i)}
                    className="shrink-0 p-1 rounded-lg text-text-muted hover:text-text-primary hover:bg-hover transition-colors"
                    aria-label="Remove file"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex gap-2">
            <button
              onClick={createZip}
              disabled={files.length === 0 || compressing}
              className="rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-white hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {compressing ? "Creating\u2026" : "Create ZIP"}
            </button>
            <button
              onClick={() => setFiles([])}
              className="rounded-lg border border-border-light px-5 py-2.5 text-xs font-medium text-text-secondary hover:bg-hover transition-colors"
            >
              Clear All
            </button>
          </div>
        </div>
      ) : (
        <div>
          {zipEntries.length === 0 && !extracting ? (
            <div
              {...zipDrop}
              onClick={triggerZip}
              className="rounded-lg border-2 border-dashed border-border-light p-8 text-center cursor-pointer hover:border-accent transition-colors"
            >
              <ZipInput />
              <p className="text-sm text-text-secondary">
                Drop a ZIP file here or click to browse
              </p>
            </div>
          ) : null}

          {extracting && (
            <p className="text-center py-8 text-sm text-text-muted">
              Loading ZIP contents\u2026
            </p>
          )}

          {extractError && (
            <div className="mt-4 text-sm text-text-secondary bg-raised rounded-lg p-3">
              {extractError}
            </div>
          )}

          {zipEntries.length > 0 && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-text-secondary">
                  {zipFile?.name} ({zipEntries.filter((e) => !e.dir).length}{" "}
                  files)
                </p>
                <button
                  onClick={() => {
                    setZipEntries([]);
                    setZipFile(null);
                  }}
                  className="rounded-lg border border-border-light px-4 py-2 text-xs font-medium text-text-secondary hover:bg-hover transition-colors"
                >
                  Close
                </button>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {zipEntries.map((entry) => (
                  <div
                    key={entry.name}
                    className="rounded-lg border border-border-light bg-base p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {entry.dir ? (
                        <svg
                          className="h-5 w-5 shrink-0 text-text-muted"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="h-5 w-5 shrink-0 text-text-muted"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-text-primary truncate">
                          {entry.name}
                        </p>
                        {!entry.dir && (
                          <p className="text-xs text-text-muted">
                            {formatBytes(entry.size)}
                          </p>
                        )}
                      </div>
                    </div>
                    {!entry.dir && (
                      <button
                        onClick={() =>
                          downloadBlob(
                            entry.data,
                            entry.name.split("/").pop() || entry.name,
                          )
                        }
                        className="shrink-0 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white hover:bg-accent-hover transition-colors"
                      >
                        Download
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
