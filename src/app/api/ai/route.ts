import { NextResponse } from "next/server";
import type { CvData } from "@/lib/cvTypes";

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

type RequestBody =
  | { type: "summary"; data: CvData }
  | { type: "bullets"; role: string; company: string; currentBullets: string[] };

export async function POST(req: Request) {
  const apiKey = process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GOOGLE_AI_API_KEY არ არის კონფიგურირებული (.env.local-ში დაამატე)" },
      { status: 500 }
    );
  }

  let body: RequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  try {
    if (body.type === "summary") {
      const summary = await generateSummary(body.data, apiKey);
      return NextResponse.json({ summary });
    }

    if (body.type === "bullets") {
      const bullets = await improveBullets(
        body.role,
        body.company,
        body.currentBullets,
        apiKey
      );
      return NextResponse.json({ bullets });
    }

    return NextResponse.json({ error: "Invalid type" }, { status: 400 });
  } catch (err) {
    console.error("AI API error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

async function callGemini(
  systemPrompt: string,
  userPrompt: string,
  apiKey: string
): Promise<string> {
  const url = `${GEMINI_API_URL}?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: userPrompt }] }],
      system_instruction: { parts: [{ text: systemPrompt }] },
      generationConfig: {
        temperature: 0.7,
      },
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const msg = err.error?.message || err.message || `Gemini API error: ${res.status}`;
    throw new Error(msg);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("ცარიელი პასუხი");
  return text.trim();
}

async function generateSummary(data: CvData, apiKey: string): Promise<string> {
  const parts: string[] = [];
  parts.push(`სახელი: ${data.basics.fullName || "(არ არის)"}`);
  parts.push(`პოზიცია: ${data.basics.title || "(არ არის)"}`);
  if (data.experience.length > 0) {
    parts.push(
      "გამოცდილება:",
      ...data.experience.map(
        (e) =>
          `- ${e.role} @ ${e.company}: ${e.bullets.filter(Boolean).join(" ")}`
      )
    );
  }
  if (data.projects.length > 0) {
    parts.push(
      "პროექტები:",
      ...data.projects.map(
        (p) =>
          `- ${p.name}: ${p.description || ""} ${p.technologies || ""}`.trim()
      )
    );
  }
  if (data.skills.length > 0) {
    parts.push(
      "უნარები:",
      data.skills.map((s) => s.name).join(", ")
    );
  }

  const systemPrompt = `შენ ხარ CV სპეციალისტი. დააგენერირე მოკლე პროფესიული შეჯამება (2-4 წინადადება) ქართულ ენაზე.
შეჯამება უნდა იყოს შედეგზე ორიენტირებული, ნათელი და მომხიბლავი. არ გამოიყენო ზედმეტი სახელწოდებები და მაგალითები.`;

  const userPrompt = `მომხმარებლის CV მონაცემები:\n\n${parts.join("\n")}\n\nდაწერე პროფესიული შეჯამება (2-4 წინადადება):`;

  return callGemini(systemPrompt, userPrompt, apiKey);
}

async function improveBullets(
  role: string,
  company: string,
  currentBullets: string[],
  apiKey: string
): Promise<string[]> {
  const bulletsText = currentBullets.filter(Boolean).join("\n") || "(ცარიელია)";

  const systemPrompt = `შენ ხარ CV სპეციალისტი. გააუმჯობესე სამუშაო გამოცდილების ბულეტები ქართულ ენაზე.
მიუწოდე 3-5 ბულეტს, რომლებიც მარკეტინგულია, შედეგზე ორიენტირებული და იყენებს ზოგად ფორმულას: [პასუხისმგებლობა] → [შედეგი/ზემოქმედება].
თითო ბულეტი ერთ ხაზზე, ცალკე ხაზებზე გამოტოვებით. არ დაამატო ნომრაცია ან bullet symbols.`;

  const userPrompt = `როლი: ${role}\nკომპანია: ${company}\n\nამჟამინდელი ბულეტები:\n${bulletsText}\n\nდაწერე გაუმჯობესებული ბულეტები (3-5 ხაზი):`;

  const content = await callGemini(systemPrompt, userPrompt, apiKey);
  return content
    .split("\n")
    .map((s) => s.replace(/^[-*•]\s*/, "").trim())
    .filter(Boolean);
}
