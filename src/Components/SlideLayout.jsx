import { motion } from "framer-motion";

export default function SlideLayout({ children }) {
  return (
    <motion.section
      initial={{
        opacity: 0,
        x: 60,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      exit={{
        opacity: 0,
        x: -60,
      }}
      transition={{
        duration: 0.6,
      }}
      className="relative min-h-screen overflow-auto px-6 pb-28 pt-10 sm:px-10 sm:pt-12 sm:pb-32 bg-linear-to-b from-[#FFF9F8] via-[#FFF4F4] to-[#FFEDED]"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center">
        {children}
      </div>
    </motion.section>
  );
}
