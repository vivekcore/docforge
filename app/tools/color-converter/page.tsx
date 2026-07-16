"use client";

import { useState, useCallback } from "react";
import { useCopy } from "../tool-client";

function hexToRgb(hex: string) {
  const m = hex.replace("#", "").match(/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return null;
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}

function rgbToHex(r: number, g: number, b: number) {
  return "#" + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToRgb(h: number, s: number, l: number) {
  s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export default function ColorConverterPage() {
  const [hex, setHex] = useState("#6366f1");
  const [rgb, setRgb] = useState({ r: 99, g: 102, b: 241 });
  const [hsl, setHsl] = useState({ h: 239, s: 84, l: 67 });
  const [hexInput, setHexInput] = useState("#6366f1");
  const [rgbInput, setRgbInput] = useState("99, 102, 241");
  const [hslInput, setHslInput] = useState("239, 84%, 67%");
  const { copied, copy } = useCopy();

  const fromHex = useCallback((h: string) => {
    const c = hexToRgb(h);
    if (!c) return;
    setHex(h);
    setHexInput(h);
    setRgb(c);
    setRgbInput(`${c.r}, ${c.g}, ${c.b}`);
    const hslVal = rgbToHsl(c.r, c.g, c.b);
    setHsl(hslVal);
    setHslInput(`${hslVal.h}, ${hslVal.s}%, ${hslVal.l}%`);
  }, []);

  const fromRgb = useCallback((r: number, g: number, b: number) => {
    r = clamp(r, 0, 255); g = clamp(g, 0, 255); b = clamp(b, 0, 255);
    const h = rgbToHex(r, g, b);
    setHex(h);
    setHexInput(h);
    setRgb({ r, g, b });
    setRgbInput(`${r}, ${g}, ${b}`);
    const hslVal = rgbToHsl(r, g, b);
    setHsl(hslVal);
    setHslInput(`${hslVal.h}, ${hslVal.s}%, ${hslVal.l}%`);
  }, []);

  const fromHsl = useCallback((h: number, s: number, l: number) => {
    h = clamp(h, 0, 360); s = clamp(s, 0, 100); l = clamp(l, 0, 100);
    const c = hslToRgb(h, s, l);
    const hexVal = rgbToHex(c.r, c.g, c.b);
    setHex(hexVal);
    setHexInput(hexVal);
    setRgb(c);
    setRgbInput(`${c.r}, ${c.g}, ${c.b}`);
    setHsl({ h, s, l });
    setHslInput(`${h}, ${s}%, ${l}%`);
  }, []);

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setHexInput(v);
    if (/^#[a-f\d]{6}$/i.test(v)) fromHex(v);
  };

  const handleRgbChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setRgbInput(v);
    const m = v.match(/^(\d+)\s*,\s*(\d+)\s*,\s*(\d+)$/);
    if (m) fromRgb(Number(m[1]), Number(m[2]), Number(m[3]));
  };

  const handleHslChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setHslInput(v);
    const m = v.match(/^(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%$/);
    if (m) fromHsl(Number(m[1]), Number(m[2]), Number(m[3]));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Color Converter</h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">Convert colors between HEX, RGB, and HSL</p>
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-8">
        <div className="flex items-center gap-4 mb-8">
          <input
            type="color"
            value={hex}
            onChange={(e) => fromHex(e.target.value)}
            className="h-16 w-16 cursor-pointer rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent p-1"
          />
          <div className="h-16 flex-1 rounded-xl border border-gray-200 dark:border-gray-700" style={{ backgroundColor: hex }} />
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">HEX</label>
            <div className="flex gap-2">
              <input value={hexInput} onChange={handleHexChange} placeholder="#000000" className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" />
              <button onClick={() => copy(hex)} className="shrink-0 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">{copied ? "Copied!" : "Copy"}</button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">RGB</label>
            <div className="flex gap-2">
              <input value={rgbInput} onChange={handleRgbChange} placeholder="255, 255, 255" className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" />
              <button onClick={() => copy(rgbInput)} className="shrink-0 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">{copied ? "Copied!" : "Copy"}</button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">HSL</label>
            <div className="flex gap-2">
              <input value={hslInput} onChange={handleHslChange} placeholder="0, 0%, 100%" className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-sm font-mono focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none" />
              <button onClick={() => copy(hslInput)} className="shrink-0 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-2 text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">{copied ? "Copied!" : "Copy"}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
