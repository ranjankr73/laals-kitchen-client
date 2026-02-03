import { motion } from "framer-motion"

export default function BusinessSettingHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <h1 className="text-2xl font-extrabold text-red-600">
          Business Settings
        </h1>
        <p className="text-xs text-neutral-500">
          Control daily operations without developer help
        </p>
      </div>
    </motion.header>
  )
}
