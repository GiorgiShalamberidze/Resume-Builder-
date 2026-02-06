"use client";

import type { CvData, CvMainSectionId } from "@/lib/cvTypes";

export function ModernTemplate({ data }: { data: CvData }) {
  const b = data.basics;

  const renderSection = (section: CvMainSectionId) => {
    if (section === "experience") {
      return (
        <section key="experience">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
            გამოცდილება
          </h2>
          <div className="mt-3 space-y-4">
            {data.experience.map((x) => (
              <div key={x.id}>
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-medium">
                    {x.role} — {x.company}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {x.start} – {x.end}
                  </div>
                </div>
                <div className="text-xs text-zinc-500">{x.location}</div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700">
                  {x.bullets.filter(Boolean).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (section === "projects" && data.projects.length > 0) {
      return (
        <section key="projects">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
            პროექტები
          </h2>
          <div className="mt-3 space-y-3">
            {data.projects.map((p) => (
              <div key={p.id} className="text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-medium">
                    {p.name}
                    {p.role ? ` — ${p.role}` : ""}
                  </div>
                  {p.link ? (
                    <div className="text-xs text-zinc-500">{p.link}</div>
                  ) : null}
                </div>
                {p.technologies ? (
                  <div className="mt-1 text-xs text-zinc-500">{p.technologies}</div>
                ) : null}
                {p.description ? (
                  <p className="mt-1 text-sm text-zinc-700">{p.description}</p>
                ) : null}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (section === "education") {
      return (
        <section key="education">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
            განათლება
          </h2>
          <div className="mt-3 space-y-3">
            {data.education.map((e) => (
              <div key={e.id} className="text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-medium">{e.school}</div>
                  <div className="text-xs text-zinc-500">
                    {e.start} – {e.end}
                  </div>
                </div>
                <div className="text-zinc-700">
                  {e.degree}
                  {e.field ? ` — ${e.field}` : ""}
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    return null;
  };

  return (
    <div className="h-full w-full bg-white p-8 text-zinc-900">
      <header className="flex items-start justify-between gap-6 border-b border-zinc-200 pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">{b.fullName}</h1>
          <p className="mt-1 text-sm text-zinc-600">{b.title}</p>
        </div>
        <div className="text-right text-xs text-zinc-600">
          <div>{b.location}</div>
          <div>{b.email}</div>
          <div>{b.phone}</div>
          <div className="text-zinc-700">{b.linkedin}</div>
        </div>
      </header>

      <section className="mt-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
          შეჯამება
        </h2>
        <p className="mt-2 text-sm leading-6 text-zinc-700">{b.summary}</p>
      </section>

      <div className="mt-6 grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          {data.mainSectionsOrder.map((s) => renderSection(s))}
        </div>

        <aside className="space-y-6">
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
              უნარები
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {data.skills.map((s) => (
                <span
                  key={s.id}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs text-zinc-700"
                >
                  {s.name}
                  {s.level ? ` • ${s.level}` : ""}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
              ენები
            </h2>
            <div className="mt-3 space-y-2 text-sm text-zinc-700">
              {data.languages.map((l) => (
                <div key={l.id} className="flex justify-between gap-3">
                  <span>{l.name}</span>
                  <span className="text-zinc-500">{l.level}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

