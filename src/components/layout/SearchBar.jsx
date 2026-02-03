import { motion } from "framer-motion"
import { useState } from "react"

export default function SearchBar() {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <motion.section
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="max-w-7xl mx-auto px-6 pt-6"
    >
      <motion.div
        animate={{ scale: isFocused ? 1.01 : 1 }}
        transition={{ duration: 0.2 }}
        className="
          relative
          rounded-3xl
          bg-white/70
          backdrop-blur-md
          shadow-md
          hover:shadow-lg
          transition
        "
      >
        {/* Input */}
        <input
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          type="text"
          placeholder="Search for fried rice, noodles, chicken..."
          className="
            w-full
            rounded-3xl
            bg-transparent
            px-6 py-4 pr-14
            font-openSans
            text-sm md:text-base
            text-neutral-800
            placeholder:text-neutral-400
            focus:outline-none
          "
        />

        {/* Icon */}
        <motion.span
          whileHover={{ scale: 1.15 }}
          className="
            absolute right-5 top-1/2 -translate-y-1/2
            text-neutral-400
            text-xl
            cursor-pointer
          "
        >
          🔍
        </motion.span>
      </motion.div>
    </motion.section>
  )
}
