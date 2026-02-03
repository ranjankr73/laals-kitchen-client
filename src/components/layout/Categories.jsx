import { motion } from "framer-motion"
import { Link } from "react-router-dom"

const categories = [
  { title: "Fried Rice", emoji: "🍚" },
  { title: "Noodles", emoji: "🍜" },
  { title: "Chicken Wings", emoji: "🍗" },
  { title: "Sides", emoji: "🥗" },
]

export default function Categories() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="px-6 py-16 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="
            font-outfit
            text-3xl md:text-4xl
            font-extrabold
            text-neutral-900
          "
        >
          Categories
        </motion.h2>

        <Link to="/menu">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="
            hidden sm:flex
            items-center gap-2
            px-5 py-2.5
            rounded-full
            font-montserrat
            font-semibold
            text-sm
            text-white
            bg-linear-to-r from-amber-500 to-orange-500
            shadow-md
            hover:shadow-lg
            transition
            cursor-pointer
          "
        >
          View All →
        </motion.button>
        </Link>
      </div>

      {/* Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.15 } },
        }}
        className="grid sm:grid-cols-2 md:grid-cols-4 gap-8"
      >
        {categories.map((cat, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -8 }}
            className="
              group
              relative
              bg-white
              rounded-3xl
              p-6
              text-center
              shadow-lg
              hover:shadow-2xl
              transition-shadow
              overflow-hidden
            "
          >
            {/* Hover glow */}
            <div className="absolute inset-0 bg-linear-to-br from-amber-400/20 to-rose-400/20 opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Content */}
            <div className="relative z-10">
              <div className="text-5xl mb-4">{cat.emoji}</div>

              <h3 className="font-montserrat text-lg font-bold text-neutral-900">
                {cat.title}
              </h3>
              <Link to="/menu">
              <button
                className="
                  mt-5
                  px-5 py-2
                  rounded-full
                  border border-neutral-300
                  font-openSans
                  text-sm
                  font-semibold
                  text-neutral-700
                  hover:bg-neutral-900
                  hover:text-white
                  transition
                  cursor-pointer
                "
              >
                View Menu
              </button>
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile View All */}
      <div className="flex justify-center mt-10 sm:hidden">
        <button
          className="
            px-6 py-3
            rounded-full
            font-montserrat
            font-semibold
            text-white
            bg-linear-to-r from-amber-500 to-orange-500
            shadow-md
          "
        >
          View All Categories →
        </button>
      </div>
    </motion.section>
  )
}
