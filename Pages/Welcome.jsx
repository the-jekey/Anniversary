import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import SlideLayout from "../src/Components/SlideLayout";
import FloatingHearts from "../src/Components/FloatingHearts";
import AnimatedHeart from "../src/Components/AnimatedHeart";
import Button from "../src/Components/Button";

import {
  container,
  fadeScale,
  fadeUp,
} from "../src/utils/animations";

export default function Welcome() {
  return (
    <SlideLayout>

      <FloatingHearts />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="
        relative
        z-10
        flex
        flex-col
        items-center
        text-center
        gap-8
        max-w-sm
        "
      >
        <motion.h1
          variants={fadeUp}
          className="
          text-5xl
          leading-tight
          font-bold
          text-rose-600
          "
        >
          Happy Anniversary ❤️
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="
          text-lg
          text-stone-600
          leading-relaxed
          "
        >
          To the two people
          <br />
          who taught me what
          <br />
          love truly means.
        </motion.p>

        <motion.div variants={fadeScale}>
          <AnimatedHeart />
        </motion.div>

        <motion.div variants={fadeUp}>
          <Button icon={<ArrowRight size={18} />}>
            Begin Our Journey
          </Button>
        </motion.div>
      </motion.div>

    </SlideLayout>
  );
}