import type { Tone } from "./content";

/** The choices in the "Get started" flow. The first value in each pair is what the form sends, and the second is what families read. */
export type Choice = [value: string, label: string];

export type Grade = { value: string; name: string; stage: string; tone: Tone; tall: number };
export const grades: Grade[] = [
  { value: "3-5", name: "Grade 3-5", stage: "Primary", tone: "gold", tall: 55 },
  { value: "6-8", name: "Grade 6-8", stage: "Junior", tone: "coral", tall: 70 },
  { value: "9-10", name: "Grade 9-10", stage: "Intermediate", tone: "green", tall: 85 },
  { value: "11-12", name: "Grade 11-12", stage: "Senior", tone: "blue", tall: 100 },
];

/** Each programme's value, the slug of its page, and the line on its card. Grade 3-5 has no test preparation. */
export type Option = { value: string; slug: string; line: (grade: string) => string; hidden?: string[] };
export const options: Option[] = [
  { value: "school-foundations", slug: "curriculum", line: () => "CBSE, ICSE, IB, IGCSE, GCSE, Common Core" },
  { value: "international-olympiads", slug: "olympiads", line: () => "AMC, SASMO, UKMT, IMO, USACO" },
  { value: "test-prep", slug: "test-preparation", line: () => "SAT, AP, ACT, ESAT, TMUA", hidden: ["3-5"] },
  { value: "skill-building", slug: "skills", line: (g) => (g === "3-5" ? "Scratch, Python" : g === "6-8" ? "Scratch, Python, AI, Finance" : "Python, AI, Finance") },
];

/** The optional questions for each programme. */
export type Question = { name: string; label: string; kind: "select" | "tiles" | "text"; hint: string; choices?: Choice[] };
export const questions: Record<string, Question[]> = {
  "school-foundations": [{ name: "board", label: "School board", kind: "select", hint: "Select board", choices: [["ib", "IB (International Baccalaureate)"], ["igcse", "IGCSE"], ["gcse", "GCSE"], ["common-core", "Common Core / AP"], ["cbse", "CBSE"], ["icse", "ICSE"], ["other", "Other"]] }],
  "international-olympiads": [{ name: "olympiadType", label: "Olympiad type", kind: "select", hint: "Select olympiad type", choices: [["math", "Mathematics (AMC, UKMT, SASMO)"], ["science", "Science (ISOCEA, Asia Rope)"], ["both", "Both maths and science"]] }],
  "test-prep": [
    { name: "testType", label: "Test type", kind: "tiles", hint: "Choose one or more", choices: [["SAT", "SAT"], ["ACT", "ACT"], ["AP Courses", "AP Courses"], ["ESAT", "ESAT"], ["TMUA", "TMUA"]] },
    { name: "targetScore", label: "Target score", kind: "text", hint: "e.g. 1500+ for SAT" },
  ],
  "skill-building": [{ name: "skillCategory", label: "Skill category", kind: "select", hint: "Select category", choices: [["coding", "Coding and programming"], ["digital", "Digital arts"], ["business", "Business skills"], ["communication", "Communication"], ["stem", "STEM skills"], ["life", "Life skills"]] }],
};
