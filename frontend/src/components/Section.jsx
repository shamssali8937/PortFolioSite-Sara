import { motion } from "framer-motion";
import { slideUp } from "../utilis/motion";

export default function Section({ bg, title, children }) {
  return (
    <section
      className="min-h-screen bg-cover bg-center flex items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="w-full bg-black/70 p-6 sm:p-12">
        <motion.div {...slideUp} className="max-w-6xl mx-auto">
          {title && (
            <h2 className="text-3xl sm:text-4xl font-bold text-indigo-300 mb-8">
              {title}
            </h2>
          )}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
