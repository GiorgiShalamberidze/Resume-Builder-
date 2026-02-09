"use client";

import * as React from "react";
import type { CvData } from "@/lib/cvTypes";
import { ModernTemplate } from "@/components/templates/ModernTemplate";
import { ClassicTemplate } from "@/components/templates/ClassicTemplate";
import { MinimalTemplate } from "@/components/templates/MinimalTemplate";
import { CreativeTemplate } from "@/components/templates/CreativeTemplate";
import { ExecutiveTemplate } from "@/components/templates/ExecutiveTemplate";
import { BeigeTemplate } from "@/components/templates/BeigeTemplate";

const TEMPLATES = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  beige: BeigeTemplate,
} as const;

export function CvPreview({
  data,
  previewRef,
}: {
  data: CvData;
  previewRef: React.RefObject<HTMLDivElement | null>;
}) {
  const Template = TEMPLATES[data.templateId] ?? ModernTemplate;

  return (
    <div className="h-full w-full">
      <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-lg ring-1 ring-zinc-100">
        <div ref={previewRef} className="overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-zinc-100">
          <div className="aspect-[210/297] w-full overflow-hidden">
            <div className="h-full w-full origin-top-left scale-[0.9]">
              <Template data={data} />
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-zinc-500">
          გადმოწერე PDF-ში ღილაკით „Download PDF“
        </p>
      </div>
    </div>
  );
}

