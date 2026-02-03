import { motion } from "framer-motion"

const items = [
  { name: "Chicken Fried Rice", emoji: "🍚" },
  { name: "Schezwan Noodles", emoji: "🍜" },
  { name: "Chicken Wings", emoji: "🍗" },
  { name: "Rolls", emoji: "🌯" },
]

export default function PopularItems() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="px-6 py-16 max-w-7xl mx-auto my-10"
    >
      {/* Heading */}
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="
          font-outfit
          text-3xl md:text-4xl
          font-extrabold
          text-center
          mb-12
          text-neutral-900
        "
      >
        Our Popular Items <span className="text-rose-500">🔥</span>
      </motion.h3>

      {/* Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.15 },
          },
        }}
        className="grid sm:grid-cols-2 md:grid-cols-4 gap-8"
      >
        {items.map((item, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="
              group
              bg-white
              rounded-3xl
              p-6
              text-center
              shadow-lg
              hover:shadow-2xl
              transition-shadow
              cursor-pointer
              relative
              overflow-hidden
            "
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-linear-to-br from-amber-400/20 to-rose-400/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />

            {/* Content */}
            <div className="relative z-10">
              <div className="text-5xl mb-4">{item.emoji}</div>
              <h4 className="font-montserrat text-lg font-semibold text-neutral-900">
                {item.name}
              </h4>
              <p className="font-openSans text-sm text-neutral-500 mt-2">
                Customer favorite
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}
