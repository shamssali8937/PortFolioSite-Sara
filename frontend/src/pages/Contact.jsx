import { socials } from "../../data/dummyData";

export default function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-xl w-full">
        <h2 className="text-4xl font-bold text-indigo-400 mb-8 text-center">
          Get in Touch
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {socials.map(s => (
            <div key={s} className="p-6 text-center rounded-xl bg-white/10 hover:scale-110 transition">
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
