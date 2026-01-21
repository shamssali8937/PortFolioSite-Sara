import { motion } from "framer-motion";
import { socialLinks } from "../data/dummyData";

const slideUp = { initial: { opacity: 0, y: 60 }, whileInView: { opacity: 1, y: 0 }, transition: { duration: 0.8 }, viewport: { once: true } };
const fade = { initial: { opacity: 0 }, animate: { opacity: 1, transition: { duration: 1 } } };

const Contact = () => (
  <motion.div {...fade} className="min-h-screen flex items-center justify-center px-6">
    <motion.div {...slideUp} className="max-w-xl w-full">
      <h2 className="text-4xl font-bold text-indigo-400 mb-8 text-center">Get in Touch</h2>

      <div className="grid grid-cols-3 gap-6 mb-10">
        {socialLinks.map((p) => (
          <motion.div whileHover={{ scale: 1.1 }} key={p} className="rounded-2xl p-6 text-center font-semibold bg-gradient-to-br from-indigo-500/30 to-purple-500/30 backdrop-blur border border-white/10">
            {p}
          </motion.div>
        ))}
      </div>

      <div className="text-center text-gray-400">
        <p>Email: sara.educator@email.com</p>
        <p>Location: Pakistan</p>
      </div>
    </motion.div>
  </motion.div>
);

export default Contact;
