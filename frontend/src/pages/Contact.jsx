import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaGithub,
  FaYoutube,
  FaInstagram,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";


const contacts = [
  {
    name: "LinkedIn",
    icon: <FaLinkedin size={28} />,
    link: "https://www.linkedin.com/in/sara-afzal-5710373a8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
  // {
  //   name: "GitHub",
  //   icon: <FaGithub size={28} />,
  //   link: "https://github.com",
  // },
  // {
  //   name: "YouTube",
  //   icon: <FaYoutube size={28} />,
  //   link: "https://youtube.com",
  // },
  {
    name: "Instagram",
    icon: <FaInstagram size={28} />,
    link: "https://www.instagram.com/saraafzal2501?igsh=MXc4MXF2MjE5Zm9reA==",
  },
  {
    name: "Email",
    icon: <FaEnvelope size={26} />,
    link: "mailto:saraafzal2501@gmail.com",
  },
  {
    name: "WhatsApp",
    icon: <FaWhatsapp size={28} />,
    link: "https://wa.me/923194027906",
  },
];

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl font-bold text-indigo-400 mb-10 text-center">
          Get in Touch
        </h2>

        {/* ICON CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-6 mb-12">
          {contacts.map((c) => (
            <motion.a
              key={c.name}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.96 }}
              className="
                cursor-pointer
                rounded-2xl
                p-6
                flex flex-col
                items-center
                justify-center
                gap-3
                text-white
                bg-gradient-to-br
                from-indigo-500/30
                to-purple-500/30
                backdrop-blur-xl
                border border-white/10
                shadow-lg
                hover:shadow-indigo-500/40
                transition
              "
            >
              <div className="text-indigo-300">{c.icon}</div>
              <span className="font-semibold tracking-wide">{c.name}</span>
            </motion.a>
          ))}
        </div>

        {/* INFO */}
        <div className="text-center text-gray-400 text-sm space-y-2">
            <a
              href="mailto:saraafzal2501@gmail.com"
              className="flex justify-center items-center gap-2 hover:text-indigo-400 transition"
            >
              <MdEmail className="text-lg" />
              saraafzal2501@gmail.com
            </a>
          
            <div className="flex justify-center items-center gap-2">
              <MdLocationOn className="text-lg" />
              Pakistan, Sargodha
            </div>
          </div>

      </div>
    </motion.div>
  );
}
