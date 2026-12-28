export type Tone = "blue" | "gold" | "violet" | "green" | "coral" | "navy" | "mist" | "white";

export const site = {
  name: "TridaPro",
  web: "www.tridapro.com",
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT ?? "",
};

/** The footer shows a logo for each account that has an address here. */
export const social: { icon: "instagram" | "linkedin" | "email"; label: string; url: string }[] = [
  { icon: "instagram", label: "Instagram", url: "https://www.instagram.com/tridapro_edventures/" },
  { icon: "linkedin", label: "LinkedIn", url: "" },
  { icon: "email", label: "Email", url: "" },
];

export const offices: { flag: string; name: string; lines: string[] }[] = [
  { flag: "uk", name: "UK office", lines: ["2nd Floor, 28 Grosvenor Street,", "Mayfair, London, W1K 4QR, UK"] },
  { flag: "uae", name: "Dubai office", lines: ["Meydan Grandstand, 6th Floor,", "Meydan Road, Nad Al Sheba,", "Dubai, UAE"] },
];

export const nav = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/programmes", label: "Programmes" },
  { to: "/mentors", label: "Mentors" },
  { to: "/leap", label: "LEAP" },
  { to: "/parents", label: "Parents" },
];

export const footerNav: { title: string; links: [string, string][] }[] = [
  { title: "Programmes", links: [["/programmes/curriculum", "Curriculum Learning"], ["/programmes/test-preparation", "Test Preparation"], ["/programmes/olympiads", "International Olympiads"], ["/programmes/skills", "Skill Development"]] },
  { title: "Learn more", links: [["/how-it-works", "How it works"], ["/leap", "LEAP and AI"], ["/stories", "Family stories"], ["/resources", "Resources"], ["/countries", "Countries"]] },
  { title: "TridaPro", links: [["/about", "About us"], ["/parents", "For parents"], ["/mentors", "Find a mentor"], ["/become-a-mentor", "Become a mentor"], ["/book", "Book a free demo"]] },
];

export type Glyph = "curriculum" | "test" | "olympiad" | "skills";
export type Programme = { slug: string; name: string; glyph: Glyph; tone: Tone; accent: Tone; shape: string; line: string; hero: string; intro: string; items: [string, string][]; steps: [string, string][] };
export const programmes: Programme[] = [
  {
    slug: "curriculum", name: "Curriculum Learning", glyph: "curriculum", tone: "blue", accent: "gold", shape: "0 100% 0 0",
    line: "Lessons matched to your child’s exact board, so school and mentor pull the same way.",
    hero: "School makes sense again",
    intro: "Your mentor teaches to the board your child is on: its topics, its question style and its marking.",
    items: [["IB", "Diploma maths and sciences, with guidance for the Internal Assessment."], ["AP", "The course content first, then the style of the May exams."], ["A-Level", "Depth in two or three subjects, with plenty of past-paper practice."], ["GCSE", "Secure basics, then the longer questions that carry the marks."], ["IGCSE", "Cambridge topics and command words, one at a time."], ["CBSE", "NCERT concepts made clear, then board-style answers."]],
    steps: [["Check the board", "We start with the syllabus and what school has covered so far."], ["Close the gap", "The mentor teaches the missing idea before the new one."], ["Stay a step ahead", "Your child meets the next topic before the classroom does."]],
  },
  {
    slug: "test-preparation", name: "Test Preparation", glyph: "test", tone: "violet", accent: "coral", shape: "50%",
    line: "Find the weak topics, practise those first, then sit full mock tests.",
    hero: "Walk in ready",
    intro: "A good plan is mostly knowing what to skip. We find the topics that cost marks and work on those first.",
    items: [["SAT", "Reading and writing, and maths."], ["ACT", "English, maths and reading, with science if you need it."], ["GRE", "Verbal, quantitative and analytical writing."], ["GMAT", "Quantitative, verbal and data insights."], ["JEE", "Physics, chemistry and maths for Main and Advanced."], ["NEET", "Physics, chemistry and biology."], ["UCAT", "For medicine and dentistry applicants in the UK."], ["TMUA", "University admissions test in mathematics."], ["ESAT", "Admissions test for engineering and science courses."]],
    steps: [["Sit a first test", "It shows where the marks are going, topic by topic."], ["Practise what costs marks", "Short sets on weak topics, checked live."], ["Rehearse the real thing", "Full mock tests, timed, then a calm look at each mistake."]],
  },
  {
    slug: "olympiads", name: "International Olympiads", glyph: "olympiad", tone: "green", accent: "gold", shape: "50% 50% 0 0",
    line: "Problem solving beyond the syllabus, from a first contest to national rounds.",
    hero: "For the child who asks why",
    intro: "Olympiad problems do not ask what you remember. They ask what you can work out. A mentor makes that feel like play.",
    items: [["Mathematics", "The path towards the IMO, through AMC, UKMT, RMO and SMO."], ["Physics", "The path towards the IPhO, through BPhO, USAPhO, INPhO and SPhO."], ["Chemistry", "The path towards the IChO, with theory beyond the school course."], ["Biology", "The path towards the IBO, from cells to whole systems."], ["Informatics", "Algorithms and problem solving for programming contests."]],
    steps: [["Try a real problem", "We see how your child thinks, not only what they know."], ["Learn the tools", "New ideas, one at a time, each used straight away."], ["Compete", "Past papers and contests, then an honest review together."]],
  },
  {
    slug: "skills", name: "Skill Development", glyph: "skills", tone: "coral", accent: "white", shape: "0 40% 0 40%",
    line: "Real projects in the subjects school does not always reach.",
    hero: "Make something real",
    intro: "Each skill is learned by building: a program, a budget, a talk. Your child finishes with work they can show.",
    items: [["AI", "How it works, what it gets wrong and how to use it well."], ["Coding", "From a first program to a finished project."], ["Finance", "Saving, investing and how money decisions are made."], ["Public speaking", "Plan a talk, give it and enjoy it."]],
    steps: [["Pick a project", "Something your child actually wants to exist."], ["Build it together", "The mentor guides, and your child makes the decisions."], ["Show it", "They present the finished work and explain how it was made."]],
  },
];

export type Country = { slug: string; name: string; the: string; tone: Tone; school: string[]; contests: string[]; line: string };
export const countries: Country[] = [
  { slug: "usa", name: "USA", the: "the USA", tone: "gold", school: ["AP", "SAT", "ACT"], contests: ["USAPhO", "AMC to AIME"], line: "From AP courses to the SAT, with contest maths for those who want more." },
  { slug: "uk", name: "UK", the: "the UK", tone: "blue", school: ["GCSE", "A-Level", "PAT / MAT / STEP"], contests: ["BPhO", "UKMT / BMO"], line: "GCSEs, A-Levels and the admissions tests that follow them." },
  { slug: "india", name: "India", the: "India", tone: "coral", school: ["CBSE / ICSE", "JEE Main & Advanced", "NEET"], contests: ["INPhO", "RMO to INMO"], line: "Board exams and entrance exams, planned as one timetable." },
  { slug: "uae", name: "UAE", the: "the UAE", tone: "green", school: ["Cambridge IGCSE", "A-Level", "IB"], contests: ["BPhO", "AMC"], line: "International boards, taught by mentors who know each one." },
  { slug: "australia", name: "Australia", the: "Australia", tone: "violet", school: ["IB", "Cambridge IGCSE", "A-Level"], contests: ["AuSPhO", "AMC"], line: "International curricula, plus physics and maths contests." },
  { slug: "canada", name: "Canada", the: "Canada", tone: "navy", school: ["AP", "IB", "SAT / ACT"], contests: ["CMO", "CCC"], line: "AP and IB courses, university tests, and maths and computing contests." },
  { slug: "singapore", name: "Singapore", the: "Singapore", tone: "gold", school: ["Cambridge IGCSE", "A-Level (SG-Cambridge)", "IB"], contests: ["SPhO", "SMO"], line: "A demanding system, met with calm, steady preparation." },
];

export const stories: { quote: string; short: string; who: string; where: string; tone: Tone; programme: string }[] = [
  { quote: "TridaPro changed the way my son learns. The 1-on-1 attention and progress reports give us complete peace of mind. We see the difference in his confidence and results!", short: "Complete peace of mind", who: "Neha Sharma", where: "Parent, Dubai", tone: "blue", programme: "1-on-1 classes" },
  { quote: "My daughter had never tried competition maths before. Her TridaPro mentor broke AMC 10 problems down step by step, and the weekly progress reports showed us exactly where she was improving. She walked into the exam confident.", short: "She walked into the exam confident", who: "Parent of a Grade 9 student", where: "California, USA", tone: "coral", programme: "AMC 10" },
  { quote: "IB DP Maths AA HL and Physics felt overwhelming until my son started 1-on-1 sessions. His mentor teaches exactly to the IB assessment style, including IA guidance, and his predicted grades have gone up. We finally feel in control.", short: "We finally feel in control", who: "Parent of an IB DP Year 1 student", where: "Abu Dhabi, UAE", tone: "green", programme: "IB Diploma" },
];

export const leap: [string, string, Tone][] = [
  ["Smart assessments", "Show what is secure and what needs work.", "blue"],
  ["Personalised path", "The next topic is always clear.", "green"],
  ["Live classes", "Ask, solve and understand, face to face.", "violet"],
  ["Progress reports", "Families read the same picture as the mentor.", "gold"],
  ["AI insights", "AI spots the patterns. Your mentor decides what they mean.", "coral"],
];

export const faqs: [string, string][] = [
  ["Is every class one-to-one?", "Yes. Every class is live, online and one-to-one, in every programme."],
  ["What happens in the free demo?", "Your child has a real class with a mentor. Afterwards you hear what went well and which topic we would start with."],
  ["What will the report tell me?", "Three things: where your child stands, what changed and what comes next. You can read it in a couple of minutes."],
  ["What if progress is slow?", "We tell you early, and we bring a plan. A flat score usually means the approach needs to change."],
  ["What does AI do in the lessons?", "On LEAP, AI looks for patterns in practice and test answers. The mentor reads them and decides what to teach."],
  ["Which countries do you teach in?", "We teach online for families in the USA, UK, India, UAE, Australia, Canada and Singapore."],
];

export type Article = { slug: string; title: string; tone: Tone; line: string; body: [string | null, string[]][] };
export const articles: Article[] = [
  { slug: "read-a-progress-report", title: "Read a progress report in two minutes", tone: "violet", line: "Three questions tell you nearly everything.", body: [
    [null, ["A report can be full of numbers and still leave you unsure. You do not need all of them. Read it with three questions in mind."]],
    ["Where does my child stand?", ["Look at topics, not the overall score. A child on 70% overall may be secure in algebra and lost in geometry, and only the second part needs your attention."]],
    ["What changed?", ["Compare each topic with last time. A small rise in a weak topic is worth more than a high score in a strong one. If nothing moved, ask what will be done differently."]],
    ["What is next?", ["A useful report names one next step. If you cannot find it, ask the mentor for one sentence: what will you teach next, and why?"]],
    ["What to say at home", ["Start with what grew. “You found fractions hard last month, and look at this” is a better opening than any percentage."]]] },
  { slug: "when-a-topic-will-not-stick", title: "When a topic will not stick", tone: "coral", line: "The problem is often one step further back.", body: [
    [null, ["Some topics refuse to stay in, however many worksheets go by. More of the same rarely helps. Try looking one step back."]],
    ["Find the missing step", ["Trouble with quadratic equations is often trouble with factorising. Trouble with moles is often trouble with ratio. Ask your child to explain the last part that made sense, and start there."]],
    ["Say it out loud", ["Ask your child to teach the idea to you. The place where the explanation goes quiet is the place to work on."]],
    ["Leave a gap, then return", ["Practise for a short time today, again in two days and again next week. Remembering after a gap is what makes learning last."]]] },
  { slug: "the-night-before-an-exam", title: "The night before an exam", tone: "green", line: "Less revision, more sleep.", body: [
    [null, ["By now the learning is done. The job tonight is to arrive rested and calm."]],
    ["Look, do not learn", ["Read through a page of key facts you already know. Leave new topics alone. Meeting one tonight mostly brings worry."]],
    ["Pack the bag", ["Pens, calculator, ID, water, and the time and place written down. It is a small thing that removes a large one from the morning."]],
    ["Stop at a set time", ["Choose when revision ends and keep to it. Sleep helps the brain hold on to what it has learned."]],
    ["In the exam", ["Read each question twice. Start with one you can do. If you get stuck, leave a gap and move on, because the next question may be a friend."]]] },
];
