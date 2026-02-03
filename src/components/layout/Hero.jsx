import { motion } from "framer-motion"
import { Link } from "react-router-dom"

export default function Hero() {
  return (
    <section
      className="
        relative overflow-hidden
        grid md:grid-cols-2
        gap-12
        px-6 py-24
        max-w-7xl mx-auto
        items-center
      "
    > 

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10"
      >
        <h2
          className="
            font-outfit
            text-5xl md:text-6xl
            font-extrabold
            leading-tight
            text-neutral-900
          "
        >
          Hungry?? <br />
          <span className="bg-linear-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
            Keep calm
          </span>
          <br />
          & order from <br />
          <span className="bg-linear-to-r from-red-600 to-rose-500 bg-clip-text text-transparent">
            Laal&apos;s
          </span>
        </h2>

        <p
          className="
            mt-6
            font-openSans
            text-neutral-600
            max-w-md
            text-lg md:text-xl
            leading-relaxed
          "
        >
          One stop solution for late-night cravings.
          <br />
          Open only for night owls 🦉.
        </p>

        <Link to="/menu">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="
            mt-8
            inline-flex items-center gap-2
            rounded-2xl
            bg-linear-to-r from-red-500 to-orange-400
            px-9 py-4
            text-lg
            font-semibold
            text-white
            shadow-lg
            hover:shadow-2xl
            transition
            cursor-pointer
          "
        >
          Order Now
          <span>🍜</span>
        </motion.button>
        </Link>
      </motion.div>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        className="relative z-10 flex justify-center"
      >
        <motion.img
          src="/images/hero.png"
          alt="Hero food"
          className="w-[85%] max-w-md object-contain drop-shadow-2xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  )
}
