import { motion } from "framer-motion"
import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="
        z-50
        backdrop-blur-md
        bg-white/70
        border-b border-neutral-200/40
      "
    >
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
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

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {["Home", "Menu", "About", "Contact"].map((item, index) => (
            
            <motion.span
              key={index}
              whileHover="hover"
              initial="rest"
              animate="rest"
              className="
                relative
                font-montserrat
                text-sm
                font-semibold
                text-neutral-700
                cursor-pointer
              "
            >
              <Link to={
                item == "Home" ? "/" : item.toLowerCase()
              }>
              {item}

              {/* Animated underline */}
              <motion.span
                variants={{
                  rest: { scaleX: 0 },
                  hover: { scaleX: 1 },
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="
                  absolute left-0 -bottom-1
                  h-0.5 w-full
                  origin-left
                  bg-linear-to-r from-amber-500 to-orange-500
                "
              />
              </Link>
            </motion.span>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}
