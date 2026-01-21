import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import Magnetic from "../components/Magnetic";
import { education, subjects, hobbies } from "../../data/dummyData";

export default function Home() {
  return (
    <>
      <Section bg="hero.jpg">
        <div className="floating">
          <h1 className="text-4xl sm:text-6xl font-extrabold">
            Educator.<br />Research-Driven.<br />Future Forensic Expert.
          </h1>
          <p className="mt-6 text-gray-300 max-w-xl">
            Designing meaningful learning experiences built on clarity and curiosity.
          </p>
        </div>
      </Section>

      <Section bg="education.jpg" title="Education">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map(e => (
            <GlassCard key={e}>{e}</GlassCard>
          ))}
        </div>
      </Section>

      <Section bg="subjects.jpg" title="Subjects">
        <div className="flex flex-wrap gap-4">
          {subjects.map(s => (
            <Magnetic key={s}>
              <span className="px-5 py-2 rounded-full bg-white/10">{s}</span>
            </Magnetic>
          ))}
        </div>
      </Section>

      <Section bg="hobbies.jpg" title="Beyond Academics">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {hobbies.map(h => (
            <Magnetic key={h}>
              <div className="bg-white/90 text-indigo-700 rounded-xl p-4 text-center">{h}</div>
            </Magnetic>
          ))}
        </div>
      </Section>
    </>
  );
}
