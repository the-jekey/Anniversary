import { motion } from "framer-motion";

const letterLines = [
  "Dear Mom & Dad,",
  "",
  "Thank you for every sacrifice,",
  "every smile,",
  "every lesson,",
  "and every hug.",
  "",
  "Everything I am today",
  "is because of you.",
  "",
  "Watching your love has taught me",
  "what true commitment looks like.",
  "",
  "I wish you both endless happiness,",
  "good health,",
  "and many more beautiful years together.",
  "",
  "Happy Anniversary ❤️",
  "",
  "With all my love,",
  "— Your Child",
];

export default function LetterCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="
        relative
        w-full
        rounded-4xl
        border border-white/60
        bg-[#FFFDF9]/80
        p-7
        shadow-2xl
        backdrop-blur-xl
      "
    >
      {/* Decorative Corners */}
      <div className="absolute left-5 top-5 h-3 w-3 rounded-full bg-rose-300" />
      <div className="absolute right-5 top-5 h-3 w-3 rounded-full bg-pink-300" />
      <div className="absolute bottom-5 left-5 h-3 w-3 rounded-full bg-orange-200" />
      <div className="absolute bottom-5 right-5 h-3 w-3 rounded-full bg-rose-200" />

      <div className="space-y-3 text-[17px] leading-8 text-stone-700">
        {letterLines.map((line, index) => (
          <motion.p
            key={index}
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.18,
              duration: 0.45,
            }}
          >
            {line === "" ? <>&nbsp;</> : line}
          </motion.p>
        ))}
      </div>
    </motion.div>
  );
}