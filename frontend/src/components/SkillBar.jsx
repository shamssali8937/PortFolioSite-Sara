import { motion } from "framer-motion";

export default function SkillBar({ name, value }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{name}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ duration: 1 }}
          className="h-full bg-indigo-500 rounded-full"
        />
      </div>
    </div>
  );
}
