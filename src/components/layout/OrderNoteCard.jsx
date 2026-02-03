import { motion } from "framer-motion"

export default function OrderNoteCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="
        bg-white/80
        backdrop-blur-md
        rounded-3xl
        shadow-lg
        border border-neutral-200/60
        p-6
      "
    >
      {/* Header */}
      <h3 className="font-outfit text-lg md:text-xl font-extrabold text-neutral-900">
        Order Notes <span className="ml-1">📝</span>
      </h3>

      <p className="mt-1 text-sm text-neutral-500 font-openSans">
        Any last instructions before placing the order?
      </p>

      {/* Textarea */}
      <motion.textarea
        whileFocus={{ scale: 1.01 }}
        rows={3}
        placeholder="Call when reached, don't ring bell, extra spicy, etc."
        className="
          mt-4
          w-full
          resize-none
          rounded-2xl
          border border-neutral-300
          p-3
          font-openSans
          text-sm
          text-neutral-800
          placeholder:text-neutral-400
          focus:outline-none
          focus:ring-2
          focus:ring-red-400
          focus:border-transparent
          transition
        "
      />

      {/* Helper */}
      <p className="mt-2 text-xs text-neutral-500">
        Optional • Shared with the kitchen & delivery partner
      </p>
    </motion.div>
  )
}
