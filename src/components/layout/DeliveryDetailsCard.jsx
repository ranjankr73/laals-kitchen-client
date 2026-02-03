import { motion } from "framer-motion"

export default function DeliveryDetailsCard() {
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
        Delivery Details <span className="ml-1">📍</span>
      </h3>

      {/* Name + Phone */}
      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Full Name"
          className="
            w-full
            rounded-2xl
            border border-neutral-300
            p-3
            font-openSans
            text-sm
            focus:outline-none
            focus:ring-2
            focus:ring-red-400
            focus:border-transparent
            transition
          "
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="
            w-full
            rounded-2xl
            border border-neutral-300
            p-3
            font-openSans
            text-sm
            focus:outline-none
            focus:ring-2
            focus:ring-red-400
            focus:border-transparent
            transition
          "
        />
      </div>

      {/* Address */}
      <input
        type="text"
        placeholder="Hostel / Building Name"
        className="
          mt-4 w-full
          rounded-2xl
          border border-neutral-300
          p-3
          font-openSans
          text-sm
          focus:outline-none
          focus:ring-2
          focus:ring-red-400
          focus:border-transparent
          transition
        "
      />

      <textarea
        rows={3}
        placeholder="Room No / Landmark"
        className="
          mt-4 w-full
          rounded-2xl
          border border-neutral-300
          p-3
          font-openSans
          text-sm
          resize-none
          focus:outline-none
          focus:ring-2
          focus:ring-red-400
          focus:border-transparent
          transition
        "
      />

      {/* Helper text */}
      <p className="mt-3 text-xs text-neutral-500">
        We’ll only use this to deliver your food 🍜
      </p>
    </motion.div>
  )
}
