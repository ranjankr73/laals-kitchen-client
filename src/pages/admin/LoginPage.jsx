import { motion } from "framer-motion"

export default function LoginPage() {
  return (
    <div
      className="
        min-h-screen
        bg-linear-to-br from-red-600 via-red-700 to-orange-600
        flex items-center justify-center
        px-4
        text-neutral-900
      "
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="
          w-full max-w-md
          bg-white/90
          backdrop-blur-md
          rounded-3xl
          shadow-2xl
          p-8
        "
      >
        {/* Brand */}
        <div className="text-center mb-8">
          <h1
            className="
              font-outfit
              text-3xl
              font-extrabold
              bg-linear-to-r from-red-600 to-orange-500
              bg-clip-text text-transparent
            "
          >
            Laal’s Kitchen
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Kitchen Staff Login
          </p>
        </div>

        {/* Login Form */}
        <form className="space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter username"
              className="
                w-full
                rounded-xl
                border border-neutral-300
                p-3
                text-sm
                focus:outline-none
                focus:ring-2
                focus:ring-red-400
              "
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              className="
                w-full
                rounded-xl
                border border-neutral-300
                p-3
                text-sm
                focus:outline-none
                focus:ring-2
                focus:ring-red-400
              "
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="
              w-full
              bg-linear-to-r from-red-500 to-orange-400
              text-white
              py-3
              rounded-xl
              font-bold
              text-lg
              shadow-md
              hover:shadow-xl
              transition
            "
          >
            Login
          </motion.button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-neutral-300" />
          <span className="text-xs text-neutral-400">
            Secure Access
          </span>
          <div className="flex-1 h-px bg-neutral-300" />
        </div>

        {/* Info */}
        <div className="text-center text-sm text-neutral-500">
          Authorized kitchen staff only 🔒
          <br />
          Contact owner if access is needed
        </div>
      </motion.div>
    </div>
  )
}
