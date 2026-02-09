"use client";

import * as React from "react";
import type { CvTemplateId } from "@/lib/cvTypes";
import { createDefaultCvData, createEmptyCvData } from "@/lib/cvTypes";
import { clearCvData, getInitialCvData, saveCvData } from "@/lib/cvStorage";
import type { CvPresetId } from "@/lib/cvPresets";
import { cvPresetLabels, getPreset } from "@/lib/cvPresets";
import { exportPreviewToPdf, getExportCount, incrementExportCount } from "@/lib/exportPdf";
import { CvForm } from "@/components/CvForm";
import { CvPreview } from "@/components/CvPreview";
import { LinkedInTips } from "@/components/LinkedInTips";
import { JobMatchChecker } from "@/components/JobMatchChecker";
import { JobsSection } from "@/components/JobsSection";
import { Button } from "@/components/ui/Button";

const templateLabels: Record<CvTemplateId, string> = {
  modern: "Modern",
  classic: "Classic",
  minimal: "Minimal",
  creative: "Creative",
  executive: "Executive",
  beige: "Beige",
};

export function CvBuilder() {
  const [data, setData] = React.useState(() => createEmptyCvData());
  const [selectedPreset, setSelectedPreset] =
    React.useState<CvPresetId>("junior-dev");
  const [exportCount, setExportCount] = React.useState(0);
  const [showPaywall, setShowPaywall] = React.useState(false);
  const [isExporting, setIsExporting] = React.useState(false);
  const previewRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    setData(getInitialCvData());
    setExportCount(getExportCount());
  }, []);

  React.useEffect(() => {
    saveCvData(data);
  }, [data]);

  const handleApplyPreset = () => {
    setData(getPreset(selectedPreset));
  };

  const handleExport = async () => {
    const currentCount = getExportCount();
    if (currentCount >= 1) {
      setShowPaywall(true);
      return;
    }
    try {
      setIsExporting(true);
      await exportPreviewToPdf(previewRef.current, "cv-ge.pdf");
      incrementExportCount();
      setExportCount(getExportCount());
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-dvh bg-gradient-to-br from-slate-50 via-zinc-50 to-stone-50">
      <header className="sticky top-0 z-10 border-b border-zinc-200/80 bg-white/90 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-zinc-900">
                AI Resume Builder
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                ქართული
              </span>
            </div>
            <div className="mt-0.5 text-xs text-zinc-500">
              შექმენი პროფესიული CV თანამედროვე შაბლონებით
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 shadow-sm">
              <span className="hidden text-xs text-zinc-500 sm:inline">
                პროფილი:
              </span>
              <select
                className="rounded-lg border border-zinc-200 bg-white px-2 py-1 text-xs text-zinc-800"
                value={selectedPreset}
                onChange={(e) =>
                  setSelectedPreset(e.target.value as CvPresetId)
                }
              >
                {(Object.keys(cvPresetLabels) as CvPresetId[]).map((id) => (
                  <option key={id} value={id}>
                    {cvPresetLabels[id]}
                  </option>
                ))}
              </select>
              <Button variant="secondary" onClick={handleApplyPreset} className="px-2 py-1 text-xs">
                ტექსტის შევსება
              </Button>
            </div>

            <div className="hidden sm:block text-xs font-medium text-zinc-500">შაბლონი:</div>
            <div className="flex max-w-[280px] gap-1 overflow-x-auto rounded-xl border border-zinc-200 bg-white p-1.5 shadow-sm sm:max-w-none">
              {(["modern", "classic", "minimal", "creative", "executive", "beige"] as const).map((id) => {
                const active = data.templateId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setData((d) => ({ ...d, templateId: id }))}
                    className={[
                      "shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "bg-zinc-900 text-white shadow-sm"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900",
                    ].join(" ")}
                  >
                    {templateLabels[id]}
                  </button>
                );
              })}
            </div>

            <Button
              variant="primary"
              onClick={handleExport}
              disabled={isExporting}
              className="text-xs sm:text-sm"
            >
              {isExporting ? "ექსპორტი..." : "Download PDF"}
            </Button>

            <Button
              variant="secondary"
              onClick={() => {
                clearCvData();
                setData(createEmptyCvData());
              }}
              className="hidden sm:inline-flex"
            >
              გასუფთავება
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 lg:grid-cols-2">
        <div className="space-y-6">
          <CvForm data={data} onChange={setData} />
          <LinkedInTips
            linkedin={data.basics.linkedin}
            title={data.basics.title}
            summary={data.basics.summary}
          />
          <JobMatchChecker data={data} />
          <JobsSection />
        </div>
        <div className="lg:sticky lg:top-[76px] lg:h-[calc(100dvh-88px)]">
          <CvPreview data={data} previewRef={previewRef} />
        </div>
      </main>

      {showPaywall ? (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl ring-1 ring-zinc-200">
            <h2 className="text-sm font-semibold text-zinc-900">
              1 უფასო PDF უკვე გამოიყენე
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              ამ ვერსიაში დამატებითი ექსპორტები დაბლოკილია. რეალურ პროდუქტში აქ
              ჩაერთვება გადახდის ფანჯარა (ერთი დოკუმენტი ან პატარა subscription).
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setShowPaywall(false)}>
                დახურვა
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

