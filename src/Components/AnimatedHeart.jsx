import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function AnimatedHeart() {
  return (
    <motion.div
      animate={{
        scale: [1, 1.15, 1],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
      }}
      className="relative"
    >
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.3, 0.1, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute inset-0 rounded-full bg-rose-400 blur-[80px]"
      />

      <Heart
        fill="#ef476f"
        color="#ef476f"
        size={150}
      />
    </motion.div>
  );
}