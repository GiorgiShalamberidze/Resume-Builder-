"use client";

import * as React from "react";
import type { CvData, CvExperienceItem, CvProjectItem } from "@/lib/cvTypes";
import { uid } from "@/lib/id";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { SectionOrderControl } from "@/components/SectionOrderControl";

function AiSummaryButton({
  data,
  onResult,
}: {
  data: CvData;
  onResult: (summary: string) => void;
}) {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "summary", data }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "შეცდომა");
      onResult(json.summary ?? "");
    } catch (e) {
      setError(e instanceof Error ? e.message : "შეცდომა");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="secondary"
        onClick={handleClick}
        disabled={loading}
        className="text-xs"
      >
        {loading ? "AI მუშაობს..." : "AI-ით შეჯამების გენერაცია"}
      </Button>
      {error && (
        <span className="text-xs text-red-600">{error}</span>
      )}
    </div>
  );
}

function AiBulletsButton({
  role,
  company,
  bullets,
  onResult,
}: {
  role: string;
  company: string;
  bullets: string[];
  onResult: (bullets: string[]) => void;
}) {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "bullets",
          role,
          company,
          currentBullets: bullets,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "შეცდომა");
      const arr = json.bullets ?? [];
      onResult(Array.isArray(arr) ? arr : []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "შეცდომა");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="secondary"
        onClick={handleClick}
        disabled={loading}
        className="text-xs"
      >
        {loading ? "AI მუშაობს..." : "AI-ით ბულეტების გაუმჯობესება"}
      </Button>
      {error && (
        <span className="text-xs text-red-600">{error}</span>
      )}
    </div>
  );
}

type Props = {
  data: CvData;
  onChange: (next: CvData) => void;
};

function setBasics<K extends keyof CvData["basics"]>(
  data: CvData,
  key: K,
  value: CvData["basics"][K],
): CvData {
  return { ...data, basics: { ...data.basics, [key]: value } };
}

export function CvForm({ data, onChange }: Props) {
  const b = data.basics;

  const updateExp = (id: string, patch: Partial<CvExperienceItem>) => {
    onChange({
      ...data,
      experience: data.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    });
  };

  const addExperience = () => {
    onChange({
      ...data,
      experience: [
        ...data.experience,
        {
          id: uid("exp"),
          company: "",
          role: "",
          location: "",
          start: "",
          end: "present",
          bullets: [""],
        },
      ],
    });
  };

  const removeExperience = (id: string) => {
    onChange({ ...data, experience: data.experience.filter((e) => e.id !== id) });
  };

  const updateProject = (id: string, patch: Partial<CvProjectItem>) => {
    onChange({
      ...data,
      projects: data.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const addProject = () => {
    onChange({
      ...data,
      projects: [
        ...data.projects,
        {
          id: uid("prj"),
          name: "",
          role: "",
          link: "",
          description: "",
          technologies: "",
        },
      ],
    });
  };

  const removeProject = (id: string) => {
    onChange({ ...data, projects: data.projects.filter((p) => p.id !== id) });
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm ring-1 ring-zinc-100">
        <h2 className="text-sm font-semibold text-zinc-900">ძირითადი ინფორმაცია</h2>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="სახელი და გვარი">
            <Input
              value={b.fullName}
              onChange={(e) => onChange(setBasics(data, "fullName", e.target.value))}
              placeholder="მაგ: ნინო ქავთარაძე"
            />
          </Field>
          <Field label="პოზიცია / პროფესია">
            <Input
              value={b.title}
              onChange={(e) => onChange(setBasics(data, "title", e.target.value))}
              placeholder="მაგ: UI/UX Designer"
            />
          </Field>
          <Field label="ლოკაცია">
            <Input
              value={b.location}
              onChange={(e) => onChange(setBasics(data, "location", e.target.value))}
              placeholder="მაგ: თბილისი, საქართველო"
            />
          </Field>
          <Field label="ელფოსტა">
            <Input
              value={b.email}
              onChange={(e) => onChange(setBasics(data, "email", e.target.value))}
              placeholder="name@example.com"
              inputMode="email"
            />
          </Field>
          <Field label="ტელეფონი">
            <Input
              value={b.phone}
              onChange={(e) => onChange(setBasics(data, "phone", e.target.value))}
              placeholder="+995 ..."
              inputMode="tel"
            />
          </Field>
          <Field label="LinkedIn">
            <Input
              value={b.linkedin}
              onChange={(e) => onChange(setBasics(data, "linkedin", e.target.value))}
              placeholder="linkedin.com/in/..."
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="შეჯამება" hint="2–4 წინადადება">
              <div className="space-y-2">
                <Textarea
                  rows={4}
                  value={b.summary}
                  onChange={(e) => onChange(setBasics(data, "summary", e.target.value))}
                  placeholder="მოკლედ აღწერე გამოცდილება და რა მიმართულებით მუშაობ."
                />
                <AiSummaryButton data={data} onResult={(s) => onChange(setBasics(data, "summary", s))} />
              </div>
            </Field>
          </div>
        </div>
      </section>

      <SectionOrderControl data={data} onChange={onChange} />

      <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm ring-1 ring-zinc-100">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-zinc-900">პროექტები</h2>
          <Button variant="secondary" onClick={addProject}>
            + პროექტი
          </Button>
        </div>

        <div className="mt-4 space-y-4">
          {data.projects.map((p) => (
            <div key={p.id} className="rounded-2xl border border-zinc-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-medium text-zinc-900">
                  {p.name || "ახალი პროექტი"}
                </div>
                <Button variant="danger" onClick={() => removeProject(p.id)}>
                  წაშლა
                </Button>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="პროექტის სახელი">
                  <Input
                    value={p.name}
                    onChange={(ev) => updateProject(p.id, { name: ev.target.value })}
                    placeholder="მაგ: SaaS Dashboard"
                  />
                </Field>
                <Field label="როლი">
                  <Input
                    value={p.role}
                    onChange={(ev) => updateProject(p.id, { role: ev.target.value })}
                    placeholder="მაგ: Frontend Developer"
                  />
                </Field>
                <Field label="ბმული (არასავალდებულო)">
                  <Input
                    value={p.link ?? ""}
                    onChange={(ev) => updateProject(p.id, { link: ev.target.value })}
                    placeholder="https://..."
                  />
                </Field>
                <Field label="ტექნოლოგიები / ინსტრუმენტები">
                  <Input
                    value={p.technologies}
                    onChange={(ev) =>
                      updateProject(p.id, { technologies: ev.target.value })
                    }
                    placeholder="React, Node.js, PostgreSQL"
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="მოკლე აღწერა" hint="1–3 წინადადება">
                    <Textarea
                      rows={3}
                      value={p.description}
                      onChange={(ev) =>
                        updateProject(p.id, { description: ev.target.value })
                      }
                      placeholder="რისთვის იყო პროექტი, რა გააკეთე შენ და რა შედეგი დადგა."
                    />
                  </Field>
                </div>
              </div>
            </div>
          ))}

          {data.projects.length === 0 ? (
            <p className="text-sm text-zinc-600">
              შეგიძლია დაამატო 1–3 მნიშვნელოვანი პროექტი (pet project-ებიც ვითვლება).
            </p>
          ) : null}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm ring-1 ring-zinc-100">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-zinc-900">გამოცდილება</h2>
          <Button variant="secondary" onClick={addExperience}>
            + დამატება
          </Button>
        </div>

        <div className="mt-4 space-y-4">
          {data.experience.map((e) => (
            <div key={e.id} className="rounded-2xl border border-zinc-200 p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-medium text-zinc-900">
                  {e.role || "ახალი გამოცდილება"}
                </div>
                <Button variant="danger" onClick={() => removeExperience(e.id)}>
                  წაშლა
                </Button>
              </div>

              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="კომპანია">
                  <Input
                    value={e.company}
                    onChange={(ev) => updateExp(e.id, { company: ev.target.value })}
                  />
                </Field>
                <Field label="როლი">
                  <Input
                    value={e.role}
                    onChange={(ev) => updateExp(e.id, { role: ev.target.value })}
                  />
                </Field>
                <Field label="ლოკაცია">
                  <Input
                    value={e.location}
                    onChange={(ev) => updateExp(e.id, { location: ev.target.value })}
                  />
                </Field>
                <Field label="პერიოდი" hint="YYYY-MM">
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      value={e.start}
                      onChange={(ev) => updateExp(e.id, { start: ev.target.value })}
                      placeholder="2023-01"
                    />
                    <Input
                      value={e.end}
                      onChange={(ev) => updateExp(e.id, { end: ev.target.value })}
                      placeholder="present"
                    />
                  </div>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="ბულეტები" hint="თითო ხაზზე ერთი პუნქტი">
                    <div className="space-y-2">
                      <Textarea
                        rows={4}
                        value={e.bullets.join("\n")}
                        onChange={(ev) =>
                          updateExp(e.id, { bullets: ev.target.value.split("\n") })
                        }
                        placeholder={"მაგ:\n- პასუხისმგებლობა 1\n- შედეგი 2"}
                      />
                      <AiBulletsButton
                        role={e.role}
                        company={e.company}
                        bullets={e.bullets}
                        onResult={(bullets) => updateExp(e.id, { bullets })}
                      />
                    </div>
                  </Field>
                </div>
              </div>
            </div>
          ))}

          {data.experience.length === 0 ? (
            <p className="text-sm text-zinc-600">
              ჯერ გამოცდილება არ გაქვს დამატებული.
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}

