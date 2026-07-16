"use client";

import { useState, useRef, useEffect } from "react";
import { useFileUpload, formatBytes } from "../tool-client";

interface ZipEntry {
  name: string;
  dir: boolean;
  size: number;
  data: Blob;
}

export default function ZipPage() {
  const [tab, setTab] = useState<"compress" | "extract">("compress");

  // Compress state
  const [files, setFiles] = useState<File[]>([]);
  const compressInputRef = useRef<HTMLInputElement>(null);
  const [compressing, setCompressing] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  // Extract state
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
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">
          ZIP Compress / Extract
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          Create ZIP archives or extract files from existing archives.
        </p>
      </div>

      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setTab("compress")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            tab === "compress"
              ? "bg-indigo-600 text-white dark:text-black"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
          }`}
        >
          Compress
        </button>
        <button
          onClick={() => setTab("extract")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            tab === "extract"
              ? "bg-indigo-600 text-white dark:text-black"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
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
            className={`rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
              dragOver
                ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/30"
                : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
            }`}
          >
            <input
              ref={compressInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => e.target.files && addFiles(e.target.files)}
            />
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Drop files here or click to browse
            </p>
          </div>

          {files.length > 0 && (
            <div className="mt-4 space-y-2">
              {files.map((f, i) => (
                <div
                  key={`${f.name}-${i}`}
                  className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <svg
                      className="h-5 w-5 shrink-0 text-gray-400"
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
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                        {f.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatBytes(f.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(i)}
                    className="shrink-0 p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors"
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
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {compressing ? "Creating\u2026" : "Create ZIP"}
            </button>
            <button
              onClick={() => setFiles([])}
              className="rounded-xl border border-gray-200 dark:border-gray-700 px-5 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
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
              className="rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 p-8 text-center cursor-pointer hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
            >
              <ZipInput />
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Drop a ZIP file here or click to browse
              </p>
            </div>
          ) : null}

          {extracting && (
            <p className="text-center py-8 text-sm text-gray-500">
              Loading ZIP contents\u2026
            </p>
          )}

          {extractError && (
            <div className="mt-4 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 rounded-lg p-3">
              {extractError}
            </div>
          )}

          {zipEntries.length > 0 && (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {zipFile?.name} ({zipEntries.filter((e) => !e.dir).length}{" "}
                  files)
                </p>
                <button
                  onClick={() => {
                    setZipEntries([]);
                    setZipFile(null);
                  }}
                  className="rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  Close
                </button>
              </div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {zipEntries.map((entry) => (
                  <div
                    key={entry.name}
                    className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {entry.dir ? (
                        <svg
                          className="h-5 w-5 shrink-0 text-gray-400"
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
                          className="h-5 w-5 shrink-0 text-gray-400"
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
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                          {entry.name}
                        </p>
                        {!entry.dir && (
                          <p className="text-xs text-gray-500">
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
                        className="shrink-0 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-800 transition-colors"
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
    </div>
  );
}
