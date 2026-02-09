"use client";

import * as React from "react";
import type { CvData } from "@/lib/cvTypes";

function normalizeText(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-zა-ჰ0-9\s]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractKeywords(text: string): string[] {
  const normalized = normalizeText(text);
  const tokens = normalized.split(" ");
  const stopwords = new Set([
    "and",
    "or",
    "the",
    "with",
    "for",
    "from",
    "that",
    "this",
    "არა",
    "და",
    "ან",
    "რომ",
    "რა",
    "მი",
    "ზე",
    "ში",
  ]);
  const keywords = tokens.filter((t) => t.length >= 4 && !stopwords.has(t));
  return Array.from(new Set(keywords));
}

function buildCvText(cv: CvData): string {
  const parts: string[] = [];
  parts.push(cv.basics.title, cv.basics.summary);
  cv.experience.forEach((e) => {
    parts.push(e.company, e.role, e.location, e.bullets.join(" "));
  });
  cv.projects.forEach((p) => {
    parts.push(p.name, p.role, p.description ?? "", p.technologies ?? "");
  });
  cv.skills.forEach((s) => parts.push(s.name));
  cv.languages.forEach((l) => parts.push(l.name));
  return parts.filter(Boolean).join(" ");
}

type Props = {
  data: CvData;
};

export function JobMatchChecker({ data }: Props) {
  const [jdText, setJdText] = React.useState("");
  const [result, setResult] = React.useState<{
    matched: string[];
    missing: string[];
    score: number;
  } | null>(null);

  const handleCheck = () => {
    if (!jdText.trim()) {
      setResult(null);
      return;
    }

    const jdKeywords = extractKeywords(jdText);
    const cvKeywords = new Set(extractKeywords(buildCvText(data)));

    const matched: string[] = [];
    const missing: string[] = [];

    jdKeywords.forEach((k) => {
      if (cvKeywords.has(k)) matched.push(k);
      else missing.push(k);
    });

    const score =
      jdKeywords.length === 0
        ? 0
        : Math.round((matched.length / jdKeywords.length) * 100);

    setResult({ matched, missing, score });
  };

  return (
    <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm ring-1 ring-zinc-100">
      <h2 className="text-sm font-semibold text-zinc-900">
        ვაკანსიასთან შესაბამისობა (ATS checker — მარტივი)
      </h2>
      <p className="mt-1 text-xs text-zinc-500">
        ჩააკოპირე ვაკანსიის ტექსტი და შევამოწმებთ, რამდენი საკვანძო სიტყვა ემთხვევა შენს CV-ს.
      </p>

      <textarea
        className="mt-3 w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-900 outline-none focus:border-zinc-300 focus:ring-2 focus:ring-zinc-900/10"
        rows={5}
        placeholder="ჩააკოპირე ვაკანსიის აღწერა აქ..."
        value={jdText}
        onChange={(e) => setJdText(e.target.value)}
      />

      <div className="mt-2 flex justify-end">
        <button
          type="button"
          onClick={handleCheck}
          className="rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800"
        >
          შეამოწმე შესაბამისობა
        </button>
      </div>

      {result && (
        <div className="mt-3 space-y-2 text-xs">
          <div className="font-medium text-zinc-900">
            შეესაბამება დაახლოებით {result.score}% -ით
          </div>

          {result.matched.length > 0 && (
            <div>
              <div className="text-[11px] font-semibold text-emerald-700">
                Keywords, რომლებიც CV-ში უკვე გაქვს:
              </div>
              <div className="mt-1 flex flex-wrap gap-1">
                {result.matched.map((k) => (
                  <span
                    key={k}
                    className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] text-emerald-800"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          )}

          {result.missing.length > 0 && (
            <div>
              <div className="mt-2 text-[11px] font-semibold text-amber-700">
                Keywords, რომლებიც შეიძლება დასამატებელი იყოს:
              </div>
              <div className="mt-1 flex flex-wrap gap-1">
                {result.missing.map((k) => (
                  <span
                    key={k}
                    className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] text-amber-800"
                  >
                    {k}
                  </span>
                ))}
              </div>
              <p className="mt-1 text-[11px] text-zinc-500">
                * მხოლოდ ის სიტყვები დაამატე, რაც ნამდვილად გესაბამება გამოცდილებით.
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

