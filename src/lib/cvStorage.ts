import type { CvData } from "./cvTypes";
import { createEmptyCvData } from "./cvTypes";

const STORAGE_KEY = "airesume-cv-data";

export function loadCvData(): CvData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return null;
    return parsed as CvData;
  } catch {
    return null;
  }
}

export function saveCvData(data: CvData): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function clearCvData(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getInitialCvData(): CvData {
  const saved = loadCvData();
  if (saved) return saved;
  return createEmptyCvData();
}
