import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function ReasonCard({ title, description, index }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
        scale: 0.95,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.15,
        duration: 0.6,
      }}
      whileHover={{
        scale: 1.03,
        y: -4,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/60
        bg-white/50
        backdrop-blur-xl
        p-5
        shadow-xl
      "
    >
      {/* Glow */}
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-rose-300/20 blur-2xl" />

      <div className="relative flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br from-rose-500 via-fuchsia-500 to-pink-500 shadow-2xl shadow-pink-300/30">
          <Heart className="text-white" size={22} fill="white" />
        </div>

        <div>
          <h3 className="text-lg font-semibold text-stone-800">{title}</h3>

          <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
