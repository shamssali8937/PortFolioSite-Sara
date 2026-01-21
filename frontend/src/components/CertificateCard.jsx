import { motion } from "framer-motion";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

export default function CertificateCard({ title, file, type }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden cursor-pointer"
      onClick={() => window.open(file, "_blank")}
    >
      {type === "image" ? (
        <img
          src={file}
          alt={title}
          className="h-40 w-full object-cover"
        />
      ) : (
        <div className="h-40 flex flex-col items-center justify-center text-red-400">
          <PictureAsPdfIcon fontSize="large" />
          <span className="mt-2">PDF Certificate</span>
        </div>
      )}

      <div className="p-4 text-center text-sm font-semibold">
        {title}
      </div>
    </motion.div>
  );
}
