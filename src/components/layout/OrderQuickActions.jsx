import { motion } from "framer-motion"

export default function OrderQuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="
        bg-white/80 backdrop-blur-md
        rounded-3xl shadow-lg border border-neutral-200/60
        p-6
      "
    >
      <h3 className="font-outfit text-lg font-extrabold mb-4">
        Quick Actions ⚡
      </h3>

      <div className="grid sm:grid-cols-2 gap-4">
        <button className="border border-red-500 text-red-600 font-semibold py-3 rounded-xl hover:bg-red-50 transition">
          Reorder Same Items 🔁
        </button>
        <button className="bg-green-600 text-white font-semibold py-3 rounded-xl hover:bg-green-700 transition">
          Contact Kitchen 📞
        </button>
      </div>
    </motion.div>
  )
}
