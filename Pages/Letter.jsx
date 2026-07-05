import { motion } from "framer-motion";

import SlideLayout from "../src/Components/SlideLayout";
import FloatingHearts from "../src/Components/FloatingHearts";
import LetterCard from "../src/Components/LetterCard";

export default function Letter() {
  return (
    <SlideLayout>
      <FloatingHearts />

      {/* Background Glow */}
      <div className="absolute inset-0 bg-linear-to-b from-rose-100/20 via-transparent to-pink-100/30" />

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        className="relative z-10 w-full max-w-md"
      >
        <div
          className="absolute inset-0 rounded-4xl opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#000 0.6px, transparent 0.6px)",
            backgroundSize: "12px 12px",
          }}
        />
        <p className="text-center text-sm uppercase tracking-[0.35em] text-rose-500">
          From My Heart
        </p>

        <h1 className="mt-3 text-center text-4xl font-bold text-stone-800">
          A Letter
          <br />
          From My Heart
        </h1>

        <p className="mt-4 mb-8 text-center text-stone-600 leading-7">
          Some feelings are too precious to say aloud, so I wrote them down with
          love.
        </p>

        <LetterCard />
      </motion.div>
    </SlideLayout>
  );
}
