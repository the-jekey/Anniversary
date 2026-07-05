import { motion } from "framer-motion";

import ReasonCard from "../src/Components/ReasonCard";
import SlideLayout from "../src/Components/SlideLayout";
import FloatingHearts from "../src/components/FloatingHearts";

const reasons = [
  {
    title: "Your Unconditional Love",
    description: "You always loved me without expecting anything in return.",
  },
  {
    title: "Your Sacrifices",
    description:
      "Every dream of mine became possible because of your hard work.",
  },
  {
    title: "Your Endless Support",
    description: "You stood beside me in every success and every failure.",
  },
  {
    title: "Your Strength",
    description: "No matter how difficult life became, you faced it together.",
  },
  {
    title: "Your Kindness",
    description: "Your kindness has inspired me to become a better person.",
  },
  {
    title: "Your Beautiful Relationship",
    description: "Your love story taught me what true commitment really means.",
  },
];
const gradients = [
  "from-rose-500 to-pink-500",
  "from-pink-500 to-red-400",
  "from-orange-400 to-rose-400",
  "from-fuchsia-500 to-pink-400",
  "from-amber-400 to-rose-400",
  "from-rose-400 to-red-500",
];

export default function Reasons() {
  return (
    <SlideLayout>
      <FloatingHearts />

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
        <p className="text-center text-sm uppercase tracking-[0.35em] text-rose-500">
          Appreciation
        </p>

        <h1 className="mt-2 text-center text-4xl font-bold text-stone-800">
          Why I Love
          <br />
          You Both ❤️
        </h1>

        <p className="mt-4 text-center leading-7 text-stone-600">
          There are countless reasons, but these are just a few that come
          straight from my heart.
        </p>

        <div className="mt-10 space-y-5">
          {reasons.map((reason, index) => (
            <ReasonCard
              key={reason.title}
              title={reason.title}
              description={reason.description}
              index={index}
            />
          ))}
        </div>
      </motion.div>
    </SlideLayout>
  );
}
