export type CvTemplateId = "classic" | "modern" | "minimal" | "creative" | "executive" | "beige";

export type CvBasics = {
  fullName: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  summary: string;
};

export type CvExperienceItem = {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string; // e.g. 2023-01
  end: string; // e.g. 2025-12 or "present"
  bullets: string[];
};

export type CvEducationItem = {
  id: string;
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string;
};

export type CvSkill = {
  id: string;
  name: string;
  level?: "Beginner" | "Intermediate" | "Advanced";
};

export type CvProjectItem = {
  id: string;
  name: string;
  role: string;
  link?: string;
  description: string;
  technologies: string;
};

export type CvMainSectionId = "experience" | "projects" | "education";

export type CvData = {
  templateId: CvTemplateId;
  basics: CvBasics;
  experience: CvExperienceItem[];
  education: CvEducationItem[];
  skills: CvSkill[];
  languages: { id: string; name: string; level: string }[];
  projects: CvProjectItem[];
  mainSectionsOrder: CvMainSectionId[];
};

export function createEmptyCvData(): CvData {
  return {
    templateId: "modern",
    basics: {
      fullName: "",
      title: "",
      location: "",
      email: "",
      phone: "",
      linkedin: "",
      summary: "",
    },
    experience: [],
    education: [],
    skills: [],
    languages: [],
    projects: [],
    mainSectionsOrder: ["experience", "projects", "education"],
  };
}

export function createDefaultCvData(): CvData {
  return {
    templateId: "modern",
    basics: {
      fullName: "გიორგი აბაშიძე",
      title: "Frontend Developer",
      location: "თბილისი, საქართველო",
      email: "giorgi@example.com",
      phone: "+995 555 123 456",
      linkedin: "linkedin.com/in/giorgi-abashidze",
      summary:
        "ვქმნი სწრაფ, გამოყენებად და სუფთა ინტერფეისებს. გამოცდილება მაქვს React/Next.js ეკოსისტემაში, დიზაინ სისტემებთან და API-ებთან მუშაობაში.",
    },
    experience: [
      {
        id: "exp-1",
        company: "Example Company",
        role: "Frontend Developer",
        location: "თბილისი",
        start: "2023-03",
        end: "present",
        bullets: [
          "Next.js აპის განვითარება და კომპონენტების სტანდარტიზაცია",
          "API ინტეგრაციები და UI/UX გაუმჯობესებები",
          "Performance ოპტიმიზაციები (code-splitting, memoization)",
        ],
      },
    ],
    education: [
      {
        id: "edu-1",
        school: "თბილისის სახელმწიფო უნივერსიტეტი",
        degree: "ბაკალავრი",
        field: "კომპიუტერული მეცნიერება",
        start: "2019",
        end: "2023",
      },
    ],
    skills: [
      { id: "sk-1", name: "React", level: "Advanced" },
      { id: "sk-2", name: "Next.js", level: "Intermediate" },
      { id: "sk-3", name: "TypeScript", level: "Intermediate" },
      { id: "sk-4", name: "Tailwind CSS", level: "Intermediate" },
    ],
    languages: [
      { id: "lng-1", name: "ქართული", level: "Native" },
      { id: "lng-2", name: "ინგლისური", level: "B2" },
    ],
    projects: [
      {
        id: "prj-1",
        name: "AI Resume Builder",
        role: "Frontend Developer",
        link: "https://example.com",
        description:
          "ვებ-აპი, რომელიც მომხმარებლებს ეხმარება თანამედროვე CV-ის შექმნაში ქართულ ენაზე.",
        technologies: "Next.js, React, TypeScript, Tailwind CSS",
      },
    ],
    mainSectionsOrder: ["experience", "projects", "education"],
  };
}

