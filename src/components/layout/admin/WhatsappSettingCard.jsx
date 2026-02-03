import { motion } from "framer-motion"

export default function WhatsAppSettingCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="bg-white rounded-2xl shadow-md p-6"
    >
      <h3 className="font-bold text-lg mb-1">
        WhatsApp Number
      </h3>
      <p className="text-sm text-neutral-500 mb-3">
        Shown to customers for support
      </p>
      <input
        type="tel"
        placeholder="+91XXXXXXXXXX"
        className="w-full border rounded-xl px-4 py-2"
      />
    </motion.div>
  )
}
