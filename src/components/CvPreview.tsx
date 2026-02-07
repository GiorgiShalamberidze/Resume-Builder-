"use client";

import * as React from "react";
import type { CvData } from "@/lib/cvTypes";
import { ModernTemplate } from "@/components/templates/ModernTemplate";
import { ClassicTemplate } from "@/components/templates/ClassicTemplate";

export function CvPreview({
  data,
  previewRef,
}: {
  data: CvData;
  previewRef: React.RefObject<HTMLDivElement | null>;
}) {
  const Template =
    data.templateId === "classic" ? ClassicTemplate : ModernTemplate;

  return (
    <div className="h-full w-full">
      <div className="rounded-2xl border border-zinc-200 bg-zinc-100 p-4">
        <div ref={previewRef} className="rounded-xl bg-white shadow-sm">
          <div className="aspect-[210/297] w-full overflow-hidden">
            <div className="h-full w-full origin-top-left scale-[0.9]">
              <Template data={data} />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-zinc-500">
        Preview მხოლოდ დემოა — PDF export შემდეგ ეტაპზე დავამატებთ.
      </p>
    </div>
  );
}

