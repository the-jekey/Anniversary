import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const hearts = [...Array(12)];

export default function FloatingHearts() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: 500,

            opacity: 0,

            x: Math.random() * 350,
          }}
          animate={{
            y: [-20, -120, -260, -420],
            opacity: [0, 0.4, 0.8, 0],
            x: [0, -8, 8, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 10 + Math.random() * 5,
            delay: i * 0.8,
            ease: "linear",
          }}
          className="absolute"
        >
          <Heart size={20} fill="#ff5a7b" color="#ff5a7b" />
        </motion.div>
      ))}
    </div>
  );
}
