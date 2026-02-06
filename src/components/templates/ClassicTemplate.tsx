"use client";

import type { CvData, CvMainSectionId } from "@/lib/cvTypes";

export function ClassicTemplate({ data }: { data: CvData }) {
  const b = data.basics;

  const renderMainSection = (section: CvMainSectionId) => {
    if (section === "experience") {
      return (
        <section className="mt-5" key="experience">
          <h2 className="text-sm font-semibold">გამოცდილება</h2>
          <div className="mt-3 space-y-4">
            {data.experience.map((x) => (
              <div key={x.id}>
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-medium">
                    {x.role}, {x.company}
                  </div>
                  <div className="text-xs text-zinc-500">
                    {x.start} – {x.end}
                  </div>
                </div>
                <div className="text-xs text-zinc-500">{x.location}</div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700">
                  {x.bullets.filter(Boolean).map((bb, i) => (
                    <li key={i}>{bb}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (section === "education") {
      return (
        <section className="mt-5" key="education">
          <h2 className="text-sm font-semibold">განათლება</h2>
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

    if (section === "projects" && data.projects.length > 0) {
      return (
        <section className="mt-5" key="projects">
          <h2 className="text-sm font-semibold">პროექტები</h2>
          <div className="mt-3 space-y-3 text-sm">
            {data.projects.map((p) => (
              <div key={p.id}>
                <div className="flex items-baseline justify-between gap-4">
                  <div className="font-medium">
                    {p.name}
                    {p.role ? `, ${p.role}` : ""}
                  </div>
                  {p.link ? (
                    <div className="text-xs text-zinc-500">{p.link}</div>
                  ) : null}
                </div>
                {p.technologies ? (
                  <div className="text-xs text-zinc-500">{p.technologies}</div>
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

    return null;
  };

  return (
    <div className="h-full w-full bg-white p-8 text-zinc-900">
      <header className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">{b.fullName}</h1>
        <p className="mt-1 text-sm text-zinc-700">{b.title}</p>
        <p className="mt-2 text-xs text-zinc-600">
          {b.location} • {b.email} • {b.phone} • {b.linkedin}
        </p>
      </header>

      <hr className="my-4 border-zinc-200" />

      <section>
        <h2 className="text-sm font-semibold">შეჯამება</h2>
        <p className="mt-2 text-sm leading-6 text-zinc-700">{b.summary}</p>
      </section>
      
      {data.mainSectionsOrder.map((s) => renderMainSection(s))}

      <section className="mt-5">
        <h2 className="text-sm font-semibold">უნარები</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {data.skills.map((s) => (
            <span
              key={s.id}
              className="rounded border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs text-zinc-700"
            >
              {s.name}
              {s.level ? ` (${s.level})` : ""}
            </span>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="text-sm font-semibold">ენები</h2>
        <div className="mt-2 space-y-1 text-sm text-zinc-700">
          {data.languages.map((l) => (
            <div key={l.id} className="flex justify-between gap-3">
              <span>{l.name}</span>
              <span className="text-zinc-500">{l.level}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

