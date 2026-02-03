import { motion } from "framer-motion"

const statusConfig = {
  new: {
    border: "border-red-500",
    badge: "bg-red-600",
    label: "New",
  },
  preparing: {
    border: "border-yellow-400",
    badge: "bg-yellow-400",
    label: "Cooking",
  },
  delivery: {
    border: "border-green-500",
    badge: "bg-green-600",
    label: "On Way",
  },
}

export default function OrderCard({
  status,
  orderId,
  items,
  total,
}) {
  const cfg = statusConfig[status]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        bg-white rounded-2xl shadow-md p-5 mb-4
        border-l-4 ${cfg.border}
        relative
      `}
    >
      <span
        className={`
          absolute top-3 right-3
          text-xs text-white px-2 py-1 rounded-full
          ${cfg.badge}
        `}
      >
        {cfg.label}
      </span>

      <h3 className="font-bold">{orderId}</h3>

      {items && (
        <ul className="text-sm mt-3 space-y-1">
          {items.map((item, i) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>
      )}

      {total && (
        <p className="mt-3 font-semibold">Total: ₹{total}</p>
      )}

      {status === "new" && (
        <div className="grid grid-cols-2 gap-3 mt-4">
          <button className="bg-green-600 text-white py-2 rounded-xl">
            Accept
          </button>
          <button className="bg-red-600 text-white py-2 rounded-xl">
            Reject
          </button>
        </div>
      )}

      {status === "preparing" && (
        <div className="mt-4">
          <button className="w-full bg-orange-500 text-white py-2 rounded-xl">
            Mark as Ready
          </button>
        </div>
      )}
    </motion.div>
  )
}
