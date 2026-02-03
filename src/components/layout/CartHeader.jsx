import { motion } from "framer-motion"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export default function CartHeader() {
  const { totalQuantity } = useSelector((state) => state.cart);
  
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="
        z-40
        backdrop-blur-md
        bg-[#FFF1E8]/80
        border-b border-neutral-200/60
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Title */}
        <motion.h1
          whileHover={{ scale: 1.03 }}
          className="
            font-outfit
            text-2xl md:text-3xl
            font-extrabold
            bg-linear-to-r from-red-600 via-orange-500 to-rose-500
            bg-clip-text text-transparent
            tracking-tight
          "
        >
          Your Cart
          <span>{totalQuantity}</span>
        </motion.h1>

        {/* Back to Menu */}
        <Link to="/menu">
        <motion.span
          whileHover={{ x: -4 }}
          className="
            flex items-center gap-2
            font-montserrat
            text-sm font-semibold
            text-red-600
            hover:text-red-700
            transition
          "
        >
          <span className="text-lg">←</span>
          Back to Menu
        </motion.span>
        </Link>
      </div>
    </motion.header>
  )
}
