import { motion } from "framer-motion";

export default function VideoCard({ title, src }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden"
    >
      <video
        src={src}
        controls
        className="w-full h-40 object-cover"
      />
      <div className="p-3 text-center font-medium text-sm">
        {title}
      </div>
    </motion.div>
  );
}
