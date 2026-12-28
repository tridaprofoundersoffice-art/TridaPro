import { Report } from "../components/Report";
import { CountryGrid, Hello, LeapBand, MentorBand, Meta, Numbers, ProgrammeTabs, Questions, StoryPicker } from "../components/sections";
import { Button } from "../components/ui";

export function Home() {
  return (
    <>
      <Meta title="Live 1-on-1 mentorship and progress you can see" about="Live 1-on-1 online classes for school curricula, entrance exams, Olympiads and future skills, with progress reports that show what is secure and what comes next." />
      <section className="overflow-hidden"><div className="wrap grid items-stretch gap-x-[clamp(1.5rem,4.5vw,5rem)] lg:min-h-[min(calc(100svh-5rem),57.5rem)] lg:grid-cols-[1fr_1.12fr]">
        <div className="self-center pt-6 pb-3 lg:py-8"><h1>Always know where your child stands</h1><p className="lead mt-7 mb-8 max-w-[25em]">One mentor, live 1-on-1 classes, and a report that shows what is secure and what comes next.</p><div className="flex flex-wrap gap-3"><Button to="/book">Book a free demo</Button><Button to="/how-it-works" look="line">How it works</Button></div></div>
        <Report />
      </div></section>
      <Questions /><Numbers /><ProgrammeTabs /><MentorBand /><LeapBand /><CountryGrid /><StoryPicker /><Hello />
    </>
  );
}
