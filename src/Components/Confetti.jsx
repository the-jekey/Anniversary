import { motion } from "framer-motion";

const pieces = [...Array(40)];

export default function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((_, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0,
            y: -80,
            x: Math.random() * window.innerWidth,
            rotate: 0,
          }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: window.innerHeight + 150,
            rotate: 720,
          }}
          transition={{
            delay: Math.random() * 1.2,
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute h-3 w-3 rounded-sm"
          style={{
            backgroundColor: [
              "#ef476f",
              "#ff7096",
              "#ffd166",
              "#f4978e",
              "#ffffff",
            ][index % 5],
          }}
        />
      ))}
    </div>
  );
}