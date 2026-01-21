import { motion } from "framer-motion";
import { Card, CardContent, Chip } from "@mui/material";
import Section from "../components/Section";
import { education, subjects, goals, hobbies } from "../data/dummyData";

const fade = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 1 } } };

const Home = () => (
  <motion.div {...fade}>
    <Section bg="hero.jpg">
      <div className="max-w-3xl">
        <h1 className="text-6xl font-extrabold leading-tight">
          Educator.<br />Research‑Driven.<br />Future Forensic Expert.
        </h1>
        <p className="mt-6 text-xl text-gray-300">
          I design meaningful learning experiences built on clarity, logic, and curiosity.
        </p>
      </div>
    </Section>

    <Section bg="about.jpg" title="About Me">
      <Card className="bg-white/95 rounded-3xl max-w-3xl">
        <CardContent className="text-gray-800 text-lg leading-relaxed">
          I am an academically motivated educator with strong foundations in biochemistry and science education. My teaching philosophy emphasizes conceptual understanding, structured progression, and continuous evaluation to cultivate independent thinkers.
        </CardContent>
      </Card>
    </Section>

    <Section bg="education.jpg" title="Education">
      <div className="grid md:grid-cols-3 gap-8">
        {education.map((e) => (
          <Card key={e} className="bg-white/95 rounded-3xl">
            <CardContent className="text-indigo-700 font-semibold text-lg">{e}</CardContent>
          </Card>
        ))}
      </div>
    </Section>

    <Section bg="subjects.jpg" title="Subjects I Teach">
      <div className="flex flex-wrap gap-4">
        {subjects.map((s) => (
          <Chip key={s} label={s} className="!text-white !border-white" variant="outlined" />
        ))}
      </div>
    </Section>

    <Section bg="goals.jpg" title="Goals">
      <div className="grid md:grid-cols-2 gap-10">
        {Object.entries(goals).map(([key, val]) => (
          <Card key={key} className="bg-white/95 rounded-3xl">
            <CardContent>
              <h3 className="text-xl font-bold text-indigo-700 mb-2">{key.charAt(0).toUpperCase() + key.slice(1)}</h3>
              <p>{val}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>

    <Section bg="hobbies.jpg" title="Beyond Academics">
      <div className="grid md:grid-cols-5 gap-6">
        {hobbies.map((h) => (
          <div key={h} className="bg-white/90 text-indigo-700 rounded-2xl p-6 text-center font-semibold hover:scale-105 transition">
            {h}
          </div>
        ))}
      </div>
    </Section>
  </motion.div>
);

export default Home;
