import type { PDFDocument, PDFPage } from "pdf-lib";
import { openPdf } from "../pdf";
import { photoLayout, type Paper } from "./model";

export type Sheet = {
  id: number;
  file: File;
  index: number;
  rotation: number;
  thumbnail: string;
  kind: "pdf" | "photo";
};

function thumbnail(canvas: HTMLCanvasElement) {
  const scale = Math.min(1, 300 / Math.max(canvas.width, canvas.height));
  const small = document.createElement("canvas");
  small.width = Math.max(1, Math.round(canvas.width * scale));
  small.height = Math.max(1, Math.round(canvas.height * scale));
  small.getContext("2d")!.drawImage(canvas, 0, 0, small.width, small.height);
  return small.toDataURL("image/jpeg", 0.86);
}

async function drawPhoto(file: File) {
  if (!/\.(jpe?g|png|webp)$/i.test(file.name)) throw new Error("Unsupported image");
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0);
    return canvas;
  } finally {
    bitmap.close();
  }
}

export async function readFile(file: File, progress: (message: string) => void) {
  if (!/\.pdf$/i.test(file.name)) {
    const canvas = await drawPhoto(file);
    return [{ file, index: 0, rotation: 0, kind: "photo" as const, thumbnail: thumbnail(canvas) }];
  }
  const pdf = await openPdf(file);
  try {
    const pages: Omit<Sheet, "id">[] = [];
    for (let index = 0; index < pdf.numPages; index++) {
      progress("Reading page " + (index + 1) + " of " + pdf.numPages);
      const page = await pdf.getPage(index + 1);
      const size = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: 300 / Math.max(size.width, size.height) });
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(viewport.width));
      canvas.height = Math.max(1, Math.round(viewport.height));
      await page.render({ canvas, viewport }).promise;
      pages.push({
        file,
        index,
        rotation: 0,
        kind: "pdf",
        thumbnail: canvas.toDataURL("image/jpeg", 0.86),
      });
      page.cleanup();
    }
    return pages;
  } finally {
    await pdf.loadingTask.destroy();
  }
}

async function appendPhoto(dest: PDFDocument, file: File, paper: Paper) {
  const canvas = await drawPhoto(file);
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Image encoding failed"))),
      "image/jpeg",
      0.94,
    ),
  );
  const photo = await dest.embedJpg(await blob.arrayBuffer());
  const { w, h, ...placement } = photoLayout(photo.width, photo.height, paper);
  const page = dest.addPage([w, h]);
  page.drawImage(photo, placement);
  return page;
}

export async function compile(sheets: Sheet[], paper: Paper) {
  const { PDFDocument, degrees } = await import("pdf-lib");
  const dest = await PDFDocument.create();
  // Copy each source in a batch so pages can share embedded fonts and images.
  const groups = new Map<File, Sheet[]>();
  const copied = new Map<number, PDFPage>();
  for (const sheet of sheets) {
    if (sheet.kind === "photo") continue;
    if (!groups.has(sheet.file)) groups.set(sheet.file, []);
    groups.get(sheet.file)!.push(sheet);
  }
  for (const [file, group] of groups) {
    const src = await PDFDocument.load(await file.arrayBuffer());
    const pages = await dest.copyPages(
      src,
      group.map((s) => s.index),
    );
    group.forEach((s, i) => copied.set(s.id, pages[i]));
  }
  for (const sheet of sheets) {
    const page =
      sheet.kind === "photo"
        ? await appendPhoto(dest, sheet.file, paper)
        : dest.addPage(copied.get(sheet.id)!);
    page.setRotation(degrees((page.getRotation().angle + sheet.rotation) % 360));
  }
  return new Blob([new Uint8Array(await dest.save())], { type: "application/pdf" });
}
