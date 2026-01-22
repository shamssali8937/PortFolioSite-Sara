import Section from "../components/Section";
import GlassCard from "../components/GlassCard";
import Magnetic from "../components/Magnetic";
import { education, subjects, hobbies } from "../data/dummyData";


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
        <div className="mb-6">
           <p className="mt-6 text-gray-300 w-full text-justify">
            I am an undergraduate student currently enrolled in the <b>BS Biochemistry program at the University of Sargodha</b>. I have a strong academic background with consistently excellent results throughout my previous studies, reflecting my dedication, discipline, and commitment to continuous learning.
          </p>
          <p className="mt-6 text-gray-300 w-full text-justify">
            My academic journey has helped me develop a solid foundation in biochemical concepts, laboratory principles, and analytical thinking. I am deeply interested in understanding biological systems at the molecular level and applying scientific knowledge to real-world challenges. Alongside my coursework, I actively focus on personal growth, concept clarity, and research-oriented learning, which shapes my aspiration to contribute meaningfully to the scientific and academic community.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map(e => (
            <GlassCard key={e}>{e}</GlassCard>
          ))}
        </div>
      </Section>

      <Section bg="subjects.jpg" title="Subjects">
        <div className="mb-6">
           <p className="mt-6 text-gray-300 w-full text-justify">
            My major subject is <b>Biochemistry</b>, and I have a keen interest in the broader field of biological sciences, particularly <b>molecular biology</b> and <b>chemistry-related disciplines</b>. I enjoy exploring complex scientific concepts and breaking them down into simple, clear explanations that are easy for others to understand.
           </p> 
           <p className="mt-6 text-gray-300 w-full text-justify">
            This interest reflects my curiosity-driven approach to learning and my ability to communicate scientific ideas effectively. I am especially motivated by concept clarity, logical understanding, and continuous improvement, which allows me to engage deeply with scientific topics and share knowledge in a meaningful way.
           </p>
        </div>
        <div className="flex flex-wrap gap-4">
          {subjects.map(s => (
            // <Magnetic key={s}>
            //   <span className="px-5 py-2 rounded-full bg-white/10">{s}</span>
            // </Magnetic>
            <GlassCard key={s}>{s}</GlassCard>
          ))}
        </div>
      </Section>

      <Section bg="hobbies.jpg" title="Beyond Academics">
        <div className="mb-6">
          <p className="mt-6 text-gray-300 w-full text-justify">
           Reading educational and motivational books, exploring new scientific topics, and improving my teaching skills. I am particularly interested in learning about the latest advancements in science, technology, and psychology. I also like organizing my study materials systematically, creating notes and summaries for better understanding, and developing creative ways to explain complex concepts.
           </p> 
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {hobbies.map(h => (
            // <Magnetic key={h}>
            //   <div className="bg-white/90 text-indigo-700 rounded-xl p-4 text-center">{h}</div>
            // </Magnetic>
             <GlassCard key={h}>{h}</GlassCard>
          ))}
        </div>
      </Section>
    </>
  );
}
