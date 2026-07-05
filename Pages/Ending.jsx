import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

import SlideLayout from "../src/Components/SlideLayout";
import FloatingHearts from "../src/Components/FloatingHearts";
import AnimatedHeart from "../src/Components/AnimatedHeart";
import Confetti from "../src/Components/Confetti";
import Button from "../src/Components/Button";

const finalPhoto = "/Image-7.heic";

export default function Ending({ restart }) {
  return (
    <SlideLayout>

      <FloatingHearts />

      <Confetti />

      {/* Glow */}
      <div className="absolute inset-0 bg-linear-to-b from-pink-100/30 via-transparent to-rose-100/30" />

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="relative z-10 flex w-full max-w-md flex-col items-center"
      >
        <AnimatedHeart />

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.5,
          }}
          className="mt-8 text-center text-5xl font-bold text-stone-800"
        >
          Happy Anniversary ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 0.8,
          }}
          className="mt-5 text-center leading-7 text-stone-600"
        >
          May your love story
          continue forever
          and inspire everyone around you.
        </motion.p>

        {/* Photo */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 1.2,
          }}
          className="
          mt-10
          overflow-hidden
          rounded-4xl
          border-4
          border-white
          shadow-2xl
          "
        >
          <img
            src={finalPhoto}
            alt="Parents"
            className="h-72 w-60 object-cover"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.6,
          }}
          className="mt-8 text-center text-stone-600"
        >
          Made with ❤️ by Hardik.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 2,
          }}
          className="mt-10"
        >
          <Button
            onClick={restart}
            icon={<RotateCcw size={18} />}
          >
            Replay Journey
          </Button>
        </motion.div>

      </motion.div>

    </SlideLayout>
  );
}