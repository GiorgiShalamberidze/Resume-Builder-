"use client";

type Props = {
  linkedin: string;
  title: string;
  summary: string;
};

export function LinkedInTips({ linkedin, title, summary }: Props) {
  const missingLinkedIn = !linkedin.trim();
  const shortSummary = summary.trim().length > 0 && summary.trim().length < 160;

  return (
    <section className="rounded-2xl border border-dashed border-zinc-300 bg-gradient-to-br from-zinc-50 to-zinc-100/80 p-5 text-sm text-zinc-700 shadow-sm">
      <h2 className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
        LinkedIn რჩევები
      </h2>

      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>
          Headline-სთვის შეგიძლია გამოიყენო ფორმულა:
          <br />
          <span className="text-xs text-zinc-500">
            {title
              ? `${title} | მიმართულება / ტექნოლოგიები | შედეგზე ორიენტირებული`
              : "პოზიცია | მიმართულება / ტექნოლოგიები | შედეგზე ორიენტირებული"}
          </span>
        </li>

        {missingLinkedIn && (
          <li>
            CV-ში LinkedIn არ არის დამატებული — რეკომენდებულია პროფილის ბმული,
            სადაც ჩანს პროექტები, რეკომენდაციები და აქტივობა.
          </li>
        )}

        {shortSummary && (
          <li>
            „About“ სექცია / შეჯამება შეიძლება ოდნავ უფრო მსხვილი იყოს (3–5
            წინადადება), სადაც მოკლედ წერ:
            <span className="text-xs text-zinc-500">
              {" "}
              გამოცდილება, მიმართულება, რომელი ტიპის როლებზე ხარ ორიენტირებული და
              რა შედეგები გაქვს.
            </span>
          </li>
        )}

        <li>
          ოფიციალური ფოტოს ნაცვლად აირჩიე ნათელი, ნეიტრალური ფონით, სადაც
          სახე აშკარად ჩანს. ეს ზრდის ნდობას recruiter-ებისთვის.
        </li>
        <li>
          გამოიყენე „Featured“ სექცია: დაამატე შენი მთავარი პროექტები, GitHub
          რეპოები, case study-ები ან სტატები.
        </li>
      </ul>
    </section>
  );
}

