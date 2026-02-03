import { motion } from "framer-motion"

export default function OrdersHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-red-600">
            Orders Dashboard
          </h1>
          <p className="text-xs text-neutral-500">
            Live kitchen operations
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
            🟢 Kitchen Open
          </span>
          <span className="text-sm bg-neutral-100 px-3 py-1 rounded-full">
            Orders Today: 24
          </span>
        </div>
      </div>
    </motion.header>
  )
}
