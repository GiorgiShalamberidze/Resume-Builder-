import type { CvData } from "./cvTypes";
import { createDefaultCvData } from "./cvTypes";

export type CvPresetId = "junior-dev" | "marketing" | "project-manager";

export const cvPresetLabels: Record<CvPresetId, string> = {
  "junior-dev": "Junior Developer",
  marketing: "Marketing Specialist",
  "project-manager": "Project Manager",
};

export function getPreset(id: CvPresetId): CvData {
  const base = createDefaultCvData();

  if (id === "junior-dev") {
    return {
      ...base,
      basics: {
        ...base.basics,
        fullName: "ნიკო გელაშვილი",
        title: "Junior Frontend Developer",
        summary:
          "მაქვს 1+ წლიანი გამოცდილება Frontend მიმართულებით. ვმუშაობ React/Next.js სტეკზე, ყურადღებას ვაქცევ სუფთა კოდს, გამოყენებად ინტერფეისებს და დეტალებს. motyvirebuli ვარ სწრაფად ვისწავლო ახალი ტექნოლოგიები და ვიმუშაო გუნდურ გარემოში.",
      },
      experience: [
        {
          id: "exp-jun-1",
          company: "Startup XYZ",
          role: "Junior Frontend Developer",
          location: "თბილისი",
          start: "2024-01",
          end: "present",
          bullets: [
            "ვმუშაობ Next.js-ზე დაფუძნებულ ვებ-აპზე, ვამატებ ახალ UI კომპონენტებს და ვასწორებ ბაგებს.",
            "დიზაინის გუნდთან ერთად ვნერგავ დიზაინ სისტემას (components library, reusable styles).",
            "ვმონაწილეობ code review პროცესში და ვსწავლობ best practices-ს გამოცდილ დეველოპერებისგან.",
          ],
        },
        {
          id: "exp-jun-2",
          company: "Freelance",
          role: "Frontend Developer",
          location: "Remote",
          start: "2023-03",
          end: "2023-12",
          bullets: [
            "მცირე ბიზნესებისთვის ვქმნიდი ლენდინგ გვერდებს React/Next.js + Tailwind CSS-ით.",
            "ვტესტავდი გვერდებს სხვადასხვა მოწყობილობაზე (responsive layout, cross-browser support).",
          ],
        },
      ],
    };
  }

  if (id === "marketing") {
    return {
      ...base,
      basics: {
        ...base.basics,
        fullName: "მარიამ ჩხენკელი",
        title: "Digital Marketing Specialist",
        summary:
          "მაქვს 3+ წლიანი გამოცდილება ციფრული მარკეტინგის მიმართულებით. ვგეგმავ და ვანალიზებ Meta, Google Ads და სხვა არხების კამპანიებს. ჩემი ფოკუსია შედეგზე ორიენტირებული კამპანიები, მონაცემებზე დაფუძნებული გადაწყვეტილებები და კრეატიული კონტენტი.",
      },
      experience: [
        {
          id: "exp-mkt-1",
          company: "Agency ABC",
          role: "Digital Marketing Specialist",
          location: "თბილისი",
          start: "2022-01",
          end: "present",
          bullets: [
            "ვგეგმავ და ვმართავ performance კამპანიებს (Meta, Google Ads) სხვადასხვა ინდუსტრიებისთვის.",
            "მთლიანი ბიუჯეტის მართვა და KPI-ებზე მუშაობა (CPC, CPA, ROAS).",
            "ვამზადებ ყოველთვიურ რეპორტებს და რეკომენდაციებს კლიენტებისთვის.",
          ],
        },
        {
          id: "exp-mkt-2",
          company: "E-commerce Brand",
          role: "SMM Manager",
          location: "თბილისი",
          start: "2020-03",
          end: "2021-12",
          bullets: [
            "სოციალური მედიის სტრატეგიის შექმნა და შესრულება (Facebook, Instagram, TikTok).",
            "კონტენტის კალენდრის დაგეგმვა და კრეატიულ გუნდთან კოორდინაცია.",
          ],
        },
      ],
    };
  }

  // project-manager
  return {
    ...base,
    basics: {
      ...base.basics,
      fullName: "თათია ალექსიძე",
      title: "Project Manager",
      summary:
        "მაქვს 4+ წლიანი გამოცდილება პროექტების მართვის მიმართულებით ტექნოლოგიურ და სერვისულ კომპანიებში. ვგეგმავ პროექტებს, ვთანხმობ რესურსებს, ვმართავ რისკებს და ვადებს. მიჩვეული ვარ გუნდურ მუშაობას და Stakeholder-ებთან ეფექტურ კომუნიკაციას.",
    },
    experience: [
      {
        id: "exp-pm-1",
        company: "Tech Company",
        role: "Project Manager",
        location: "თბილისი",
        start: "2022-05",
        end: "present",
        bullets: [
          "სრული პროექტის ციკლის მართვა Discovery-დან Delivery-მდე Agile გარემოში.",
          "Backlog-ის პრიორიტეტიზაცია და Sprint-ების დაგეგმვა პროდუქტისა და დეველოპმენტის გუნდთან.",
          "Stakeholder-ებთან პროგრესის კომუნიკაცია და რისკების მართვა.",
        ],
      },
      {
        id: "exp-pm-2",
        company: "Service Company",
        role: "Coordinator / Junior PM",
        location: "თბილისი",
        start: "2020-01",
        end: "2022-04",
        bullets: [
          "პროექტის დოკუმენტაციის მზადება და სტატუს რეპორტების მომზადება.",
          "გუნდის შეხვედრების ორგანიზება, action items-ის მონიტორინგი.",
        ],
      },
    ],
  };
}

