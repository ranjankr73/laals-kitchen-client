import { motion } from "framer-motion"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export default function MenuHeader() {
  const { totalQuantity } = useSelector((state) => state.cart);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="
        sticky top-0 z-40
        backdrop-blur-md
        bg-[#FFF1E8]/80
        border-b border-neutral-200/60
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Brand */}
        <Link to="/">
        <motion.h1
          whileHover={{ scale: 1.05 }}
          className="
            font-outfit
            text-2xl md:text-3xl
            font-extrabold
            cursor-pointer
            bg-linear-to-r from-red-600 via-orange-500 to-rose-500
            bg-clip-text text-transparent
            tracking-tight
          "
        >
          Laal’s Kitchen
        </motion.h1>
        </Link>

        {/* Cart Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="
            inline-flex items-center gap-2
            rounded-2xl
            bg-linear-to-r from-red-500 to-orange-400
            px-6 py-2.5
            font-montserrat
            font-semibold
            text-white
            shadow-md
            hover:shadow-lg
            transition
            cursor-pointer
          "
        >
          <Link to="/cart">
            <span>View Cart</span>
            <span className="text-lg">🛒</span>
            <span>{totalQuantity}</span>
          </Link>
        </motion.button>
      </div>
    </motion.header>
  )
}
