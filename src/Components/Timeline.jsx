import { motion } from "framer-motion";
import {
  Heart,
  Gem,
  Home,
  Users,
  Flower2,
} from "lucide-react";

const timeline = [
  {
    icon: Heart,
    title: "First Meeting",
    text: "Where everything began ❤️",
    color: "from-rose-400 to-pink-500",
  },
  {
    icon: Gem,
    title: "Wedding Day",
    text: "Two souls became one 💍",
    color: "from-pink-500 to-red-400",
  },
  {
    icon: Home,
    title: "Built a Home",
    text: "Filled every corner with love 🏡",
    color: "from-orange-300 to-rose-400",
  },
  {
    icon: Users,
    title: "Built a Family",
    text: "Our greatest blessing 👨‍👩‍👧",
    color: "from-rose-300 to-pink-400",
  },
  {
    icon: Flower2,
    title: "Still Growing Together",
    text: "And forever will ❤️",
    color: "from-pink-300 to-rose-500",
  },
];

export default function Timeline() {
  return (
    <div className="relative mt-12 w-full max-w-md">

      {/* Vertical Line */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: "100%" }}
        transition={{ duration: 1.5 }}
        className="absolute left-6 top-0 w-1 rounded-full bg-linear-to-b from-rose-300 via-pink-400 to-rose-500"
      />

      <div className="space-y-8">

        {timeline.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{
                opacity: 0,
                x: -40,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: index * 0.25,
                duration: 0.7,
              }}
              className="relative flex gap-5"
            >
              {/* Icon */}
              <div
                className={`z-10 flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-br ${item.color} text-white shadow-xl`}
              >
                <Icon size={22} />
              </div>

              {/* Card */}
              <motion.div
                whileHover={{
                  scale: 1.02,
                  y: -2,
                }}
                className="flex-1 rounded-3xl border border-white/50 bg-white/50 p-5 shadow-xl backdrop-blur-lg"
              >
                <h3 className="text-xl font-semibold text-stone-800">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {item.text}
                </p>
              </motion.div>
            </motion.div>
          );
        })}

      </div>
    </div>
  );
}