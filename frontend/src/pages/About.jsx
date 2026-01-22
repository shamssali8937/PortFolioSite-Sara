import { motion } from "framer-motion";
import { Chip } from "@mui/material";
import {
  skills,
  certifications,
  videoLectures,
} from "../data/dummyData";

import CertificateCard from "../components/CertificateCard";
import VideoCard from "../components/VideoCard";

const slideUp = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8 },
  viewport: { once: true },
};

export default function About() {
  return (
    <motion.div className="min-h-screen px-6 py-20">
      {/* ABOUT INTRO */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mb-24">
        <motion.div {...slideUp}>
          <h2 className="text-4xl font-bold text-indigo-400 mb-4">
            About Sara
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6 text-justify">
            I am a dedicated science educator focused on clarity-driven teaching,
            student engagement, and conceptual mastery. I actively create digital
            learning content and structured video lectures for modern learners.
          </p>

          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <Chip
                key={skill.name}
                label={skill.name}
                className="!text-white !border-indigo-400"
                variant="outlined"
              />
            ))}
          </div>
        </motion.div>

        {/* VIDEO PREVIEWS */}
        <motion.div {...slideUp} className="grid grid-cols-2 gap-4">
          {videoLectures.map((v) => (
            <VideoCard key={v.title} {...v} />
          ))}
        </motion.div>
      </div>

      {/* CERTIFICATIONS */}
      <div className="max-w-6xl mx-auto mb-24">
        <motion.h3
          {...slideUp}
          className="text-3xl font-bold text-indigo-300 mb-10"
        >
          Certifications
        </motion.h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert) => (
            <CertificateCard key={cert.title} {...cert} />
          ))}
        </div>
      </div>

      {/* VIDEO LECTURES */}
      <div className="max-w-6xl mx-auto">
        <motion.h3
          {...slideUp}
          className="text-3xl font-bold text-indigo-300 mb-10"
        >
          Video Lectures
        </motion.h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videoLectures.map((video) => (
            <VideoCard key={video.title} {...video} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}