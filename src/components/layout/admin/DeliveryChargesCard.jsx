import { motion } from "framer-motion"

export default function DeliveryChargesCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="bg-white rounded-2xl shadow-md p-6 space-y-3"
    >
      <h3 className="font-bold text-lg">Delivery Charges</h3>
      <p className="text-sm text-neutral-500">
        Applied only when order total is below threshold
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1">
            Charge Amount (₹)
          </label>
          <input type="number" value={20} className="w-full border rounded-xl px-4 py-2" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">
            Apply If Order Below (₹)
          </label>
          <input type="number" value={250} className="w-full border rounded-xl px-4 py-2" />
        </div>
      </div>

      <p className="text-xs text-neutral-500">
        Orders ₹250 and above get free delivery
      </p>
    </motion.div>
  )
}
