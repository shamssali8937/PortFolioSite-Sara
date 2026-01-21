import { motion } from "framer-motion";
import { Chip } from "@mui/material";
import { teachingTools, videoTutorials } from "../data/dummyData";

const slideUp = { initial: { opacity: 0, y: 60 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, viewport: { once: true } };
const fade = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 1 } } };

const About = () => (
  <motion.div {...fade} className="min-h-screen px-6 flex items-center justify-center">
    <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10">
      <motion.div {...slideUp}>
        <h2 className="text-4xl font-bold text-indigo-400 mb-4">About Sara</h2>
        <p className="text-gray-300 leading-relaxed mb-6">
          Dedicated science educator focused on clarity-driven teaching, student engagement, and conceptual mastery. Creates interactive tutorials for modern learners.
        </p>
        <div className="flex flex-wrap gap-3">
          {teachingTools.map((t) => (
            <Chip key={t} label={t} className="!text-white !border-indigo-400" variant="outlined" />
          ))}
        </div>
      </motion.div>

      <motion.div {...slideUp} className="grid grid-cols-2 gap-4">
        {videoTutorials.map((v) => (
          <div key={v} className="rounded-2xl overflow-hidden bg-gradient-to-br from-indigo-500/30 to-purple-500/30 backdrop-blur border border-white/10 h-32 flex items-center justify-center text-lg font-semibold">
            ▶ {v}
          </div>
        ))}
      </motion.div>
    </div>
  </motion.div>
);

export default About;
