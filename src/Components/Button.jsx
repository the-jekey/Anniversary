import { motion } from "framer-motion";

export default function Button({
    children,
    onClick,
    icon
}){

    return(

        <motion.button

            whileHover={{scale:1.05}}

            whileTap={{scale:.95}}

            onClick={onClick}

            className="rounded-full
            bg-linear-to-r
            from-rose-400
            to-pink-500
            px-7
            py-3
            text-white
            shadow-xl
            font-medium
            flex
            items-center
            gap-2"

        >

            {children}

            {icon}

        </motion.button>

    )

}