import type React from "react";

function convertUnsupportedColorsToRgb(clone: HTMLElement): void {
  const doc = clone.ownerDocument;
  const win = doc.defaultView;
  const root = doc.body ?? doc.documentElement;
  if (!win || !root) return;

  const temp = doc.createElement("div");
  temp.style.position = "absolute";
  temp.style.left = "-9999px";
  temp.style.visibility = "hidden";
  root.appendChild(temp);

  const walk = (el: Element) => {
    const htmlEl = el as HTMLElement;
    const style = win.getComputedStyle(htmlEl);
    const props = ["color", "backgroundColor", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor", "outlineColor"] as const;

    for (const prop of props) {
      const val = style[prop];
      if (val && /lab\(|oklch\(|lch\(|color\(/.test(val)) {
        temp.style[prop] = val;
        const rgb = win.getComputedStyle(temp)[prop];
        if (rgb && !/lab\(|oklch\(|lch\(|color\(/.test(rgb)) {
          htmlEl.style[prop] = rgb;
        }
      }
    }
    for (let i = 0; i < el.children.length; i++) {
      walk(el.children[i]);
    }
  };

  walk(clone);
  root.removeChild(temp);
}

export async function exportPreviewToPdf(
  element: HTMLDivElement | null,
  filename = "cv.pdf",
) {
  if (!element) return;

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas"),
    import("jspdf"),
  ]);

  const canvas = await html2canvas(element, {
    scale: window.devicePixelRatio || 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    onclone: (_document: Document, clonedElement: HTMLElement) => {
      convertUnsupportedColorsToRgb(clonedElement);
    },
  } as Parameters<typeof html2canvas>[1]);

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let position = 0;
  let heightLeft = imgHeight;

  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  pdf.save(filename);
}

export function getExportCount(): number {
  if (typeof window === "undefined") return 0;
  const raw = window.localStorage.getItem("cv_export_count");
  const n = raw ? Number(raw) : 0;
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function incrementExportCount() {
  if (typeof window === "undefined") return;
  const next = getExportCount() + 1;
  window.localStorage.setItem("cv_export_count", String(next));
}

