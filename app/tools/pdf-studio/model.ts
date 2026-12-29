export type Paper = "A4" | "Letter" | "Photo";

export function photoLayout(width: number, height: number, paper: Paper) {
  if (paper === "Photo") return { width, height, x: 0, y: 0, w: width, h: height };
  const [short, long] = paper === "A4" ? [595.28, 841.89] : [612, 792];
  const [w, h] = width > height ? [long, short] : [short, long];
  const scale = Math.min((w - 48) / width, (h - 48) / height);
  return {
    width: width * scale,
    height: height * scale,
    x: (w - width * scale) / 2,
    y: (h - height * scale) / 2,
    w,
    h,
  };
}

export function move<T>(items: T[], from: number, to: number) {
  if (from === to || from < 0 || to < 0 || from >= items.length || to >= items.length) return items;
  const next = items.slice();
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
}

export function filename(name: string) {
  return (
    (name
      .trim()
      .replace(/\.pdf$/i, "")
      .replace(/[\\/:*?"<>|]/g, "-")
      .trim() || "document") + ".pdf"
  );
}
