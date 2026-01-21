import { motion } from "framer-motion";

const slideUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
  viewport: { once: true },
};

const Section = ({ bg, title, children }) => (
  <section
    className="min-h-screen bg-cover bg-center flex items-center"
    style={{ backgroundImage: `url(${bg})` }}
  >
    <div className="w-full bg-gradient-to-b from-black/70 via-black/60 to-black/80 p-12">
      <motion.div {...slideUp} className="max-w-6xl mx-auto">
        {title && (
          <h2 className="text-4xl font-bold mb-10 text-indigo-300 tracking-wide">
            {title}
          </h2>
        )}
        {children}
      </motion.div>
    </div>
  </section>
);

export default Section;
