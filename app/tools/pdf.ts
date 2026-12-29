export async function openPdf(file: File) {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
  ).toString();
  const task = pdfjs.getDocument({ data: await file.arrayBuffer() });
  try {
    return await task.promise;
  } catch (error) {
    await task.destroy();
    throw error;
  }
}
