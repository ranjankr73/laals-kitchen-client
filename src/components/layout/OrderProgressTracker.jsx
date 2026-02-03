import { motion } from "framer-motion"

const steps = [
  { title: "Order Accepted", desc: "We’ve received your order", icon: "✓", active: true },
  { title: "Preparing Food", desc: "Your food is being cooked fresh", icon: "🍳", active: true },
  { title: "Out for Delivery", desc: "Delivery partner will arrive soon", icon: "🛵", active: false },
]

export default function OrderProgressTracker() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="
        bg-white/80 backdrop-blur-md
        rounded-3xl shadow-lg border border-neutral-200/60
        p-8
      "
    >
      <h3 className="font-outfit text-lg font-extrabold mb-6">
        Order Progress 🚀
      </h3>

      <div className="space-y-6">
        {steps.map((step, i) => (
          <div key={i} className={`flex gap-4 ${!step.active && "opacity-50"}`}>
            <div className={`
              w-8 h-8 rounded-full flex items-center justify-center
              ${step.active ? "bg-green-500 text-white" : "bg-neutral-300"}
            `}>
              {step.icon}
            </div>
            <div>
              <p className="font-semibold">{step.title}</p>
              <p className="text-sm text-neutral-500">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
