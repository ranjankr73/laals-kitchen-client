import { useSelector } from "react-redux"
import { motion, AnimatePresence } from "framer-motion"

export default function StatusBanner() {
  const open = useSelector((state) => state.open);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={open ? "open" : "closed"}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`
          z-60
          text-center
          py-3
          text-sm md:text-base
          font-bold
          text-white
          tracking-wide
          ${
            open
              ? "bg-linear-to-r from-green-500 via-emerald-500 to-green-600"
              : "bg-linear-to-r from-red-500 via-rose-500 to-red-600"
          }
        `}
      >
        <motion.span
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-flex items-center gap-2"
        >
          {open ? (
            <>
              <span className="text-lg">🟢</span>
              <span>OPEN NOW • 7:00 PM – 3:00 AM</span>
            </>
          ) : (
            <>
              <span className="text-lg">🔴</span>
              <span>CLOSED NOW • SEE YOU AT 7:00 PM</span>
            </>
          )}
        </motion.span>
      </motion.div>
    </AnimatePresence>
  )
}
