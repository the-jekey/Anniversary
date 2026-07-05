import { motion } from "framer-motion";

export default function PhotoCard({ image, index, onClick }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        delay: index * 0.08,
      }}
      whileHover={{
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.97,
      }}
      onClick={() => onClick(index)}
      className={`
overflow-hidden
rounded-3xl
shadow-xl
cursor-pointer
${index % 3 === 0 ? "row-span-2" : ""}
`}
    >
      <img
        src={image}
        loading="lazy"
        alt=""
        className="aspect-square h-full w-full object-cover transition duration-500 hover:scale-110"
      />
    </motion.div>
  );
}
