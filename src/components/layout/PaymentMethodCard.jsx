import { motion } from "framer-motion"
import { useState } from "react"

export default function PaymentMethodCard() {
  const [method, setMethod] = useState("COD")

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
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
      <h3 className="font-outfit text-lg md:text-xl font-extrabold mb-5 text-neutral-900">
        Payment Method <span className="ml-1">💳</span>
      </h3>

      <div className="space-y-4">
        {/* COD */}
        <motion.label
          whileTap={{ scale: 0.98 }}
          className={`
            flex items-center gap-4
            rounded-2xl
            border
            p-4
            cursor-pointer
            transition
            ${
              method === "COD"
                ? "border-red-400 bg-red-50"
                : "border-neutral-300 hover:bg-neutral-50"
            }
          `}
        >
          <input
            type="radio"
            name="payment"
            checked={method === "COD"}
            onChange={() => setMethod("COD")}
            className="accent-red-500"
          />
          <div>
            <p className="font-montserrat font-semibold text-neutral-900">
              Cash on Delivery
            </p>
            <p className="text-xs text-neutral-500">
              Pay when your food arrives
            </p>
          </div>
        </motion.label>

        {/* UPI */}
        <motion.label
          whileTap={{ scale: 0.98 }}
          className={`
            flex items-center gap-4
            rounded-2xl
            border
            p-4
            cursor-pointer
            transition
            ${
              method === "UPI"
                ? "border-red-400 bg-red-50"
                : "border-neutral-300 hover:bg-neutral-50"
            }
          `}
        >
          <input
            type="radio"
            name="payment"
            checked={method === "UPI"}
            onChange={() => setMethod("UPI")}
            className="accent-red-500"
          />
          <div>
            <p className="font-montserrat font-semibold text-neutral-900">
              UPI
            </p>
            <p className="text-xs text-neutral-500">
              GPay • PhonePe • Paytm
            </p>
          </div>
        </motion.label>
      </div>

      {/* Trust hint */}
      <p className="mt-4 text-xs text-neutral-500">
        🔒 Payments are 100% secure
      </p>
    </motion.div>
  )
}
