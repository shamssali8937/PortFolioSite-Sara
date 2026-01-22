import { motion } from "framer-motion";

export default function GlassCard({ children }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/10 text-center backdrop-blur-xl border border-white/20 rounded-3xl p-6"
    >
      {children}
    </motion.div>
  );
}
