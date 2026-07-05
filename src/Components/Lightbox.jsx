import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

export default function Lightbox({
  images,
  current,
  close,
  next,
  prev,
}) {
  return (
    <AnimatePresence>
      {current !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            onClick={close}
            className="absolute right-5 top-5 rounded-full bg-white/20 p-2 text-white backdrop-blur"
          >
            <X />
          </button>

          <button
            onClick={prev}
            className="absolute left-3 rounded-full bg-white/20 p-2 text-white backdrop-blur"
          >
            <ChevronLeft />
          </button>

          <motion.img
            key={current}
            initial={{
              scale: 0.9,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.9,
              opacity: 0,
            }}
            src={images[current]}
            className="max-h-[80vh] rounded-3xl shadow-2xl"
          />

          <button
            onClick={next}
            className="absolute right-3 rounded-full bg-white/20 p-2 text-white backdrop-blur"
          >
            <ChevronRight />
          </button>

          <div className="absolute bottom-8 text-white">
            {current + 1} / {images.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}