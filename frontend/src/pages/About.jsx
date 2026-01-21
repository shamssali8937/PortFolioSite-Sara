import SkillBar from "../components/SkillBar";
import { skills } from "../data/dummyData";

export default function About() {
  return (
    <div className="min-h-screen px-6 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl font-bold text-indigo-400 mb-6">About Me</h2>
        <p className="text-gray-300 mb-8">
          Dedicated science educator focused on conceptual clarity and modern teaching tools.
        </p>
        <div className="space-y-4">
          {skills.map(s => (
            <SkillBar key={s.name} {...s} />
          ))}
        </div>
      </div>
    </div>
  );
}
