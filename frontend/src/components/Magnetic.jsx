import { motion } from "framer-motion";

export default function Magnetic({ children }) {
  return (
    <motion.div whileHover={{ y: -8 }} transition={{ type: "spring" }}>
      {children}
    </motion.div>
  );
}
