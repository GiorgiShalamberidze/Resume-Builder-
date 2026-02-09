"use client";

import type { CvData, CvMainSectionId } from "@/lib/cvTypes";
import { Button } from "@/components/ui/Button";

const labels: Record<CvMainSectionId, string> = {
  experience: "გამოცდილება",
  projects: "პროექტები",
  education: "განათლება",
};

type Props = {
  data: CvData;
  onChange: (next: CvData) => void;
};

export function SectionOrderControl({ data, onChange }: Props) {
  const order = data.mainSectionsOrder;

  const move = (id: CvMainSectionId, direction: -1 | 1) => {
    const idx = order.indexOf(id);
    if (idx === -1) return;
    const nextIndex = idx + direction;
    if (nextIndex < 0 || nextIndex >= order.length) return;
    const next = [...order];
    const [item] = next.splice(idx, 1);
    next.splice(nextIndex, 0, item);
    onChange({ ...data, mainSectionsOrder: next });
  };

  return (
    <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm ring-1 ring-zinc-100">
      <h2 className="text-sm font-semibold text-zinc-900">
        სექციების რიგი (CV-ში)
      </h2>
      <p className="mt-1 text-xs text-zinc-500">
        აირჩიე, რომელი სექცია ზემოთ/ქვემოთ იყოს (გამოცდილება, პროექტები, განათლება).
      </p>

      <div className="mt-3 space-y-2">
        {order.map((id) => (
          <div
            key={id}
            className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-800"
          >
            <span>{labels[id]}</span>
            <div className="flex gap-1">
              <Button
                variant="secondary"
                className="px-2 py-1 text-xs"
                onClick={() => move(id, -1)}
              >
                ↑
              </Button>
              <Button
                variant="secondary"
                className="px-2 py-1 text-xs"
                onClick={() => move(id, 1)}
              >
                ↓
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

