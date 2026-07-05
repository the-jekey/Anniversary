import { motion } from "framer-motion";

import SlideLayout from "../src/Components/SlideLayout";
import FloatingHearts from "../src/Components/FloatingHearts";
import Timeline from "../src/Components/Timeline";

export default function Story() {
  return (
    <SlideLayout>

      <FloatingHearts />

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        className="relative z-10 flex w-full max-w-md flex-col items-center"
      >
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-rose-500">
          Our Story
        </p>

        <h1 className="text-center text-4xl font-bold leading-tight text-stone-800">
          Your Journey
          <br />
          Together
        </h1>

        <p className="mt-4 text-center text-stone-600">
          Every beautiful chapter created
          another unforgettable memory.
        </p>

        <Timeline />
      </motion.div>

    </SlideLayout>
  );
}