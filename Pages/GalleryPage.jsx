import { motion } from "framer-motion";

import SlideLayout from "../src/Components/SlideLayout";
import Gallery from "../src/Components/Gallery";
import FloatingHearts from "../src/Components/FloatingHearts";

export default function GalleryPage() {
  return (
    <SlideLayout>

      <FloatingHearts />

      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(#f472b6 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="relative z-10 w-full max-w-md"
      >
        <p className="text-center uppercase tracking-[0.3em] text-rose-500 text-sm">
          Gallery
        </p>

        <h1 className="mt-2 text-center text-4xl font-bold text-stone-800">
          Some Beautiful
          <br />
          Memories
        </h1>

        <p className="mt-4 text-center text-stone-600">
          Every picture tells a story,
          every smile holds a memory.
        </p>

        <Gallery />
      </motion.div>

    </SlideLayout>
  );
}