import { motion } from "framer-motion"
import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

export default function OrderSummaryCard() {
  const { cartData, itemTotal } = useSelector((state) => state.cart);

  return (
    <motion.aside
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="
        sticky top-28
        h-fit
        bg-white/80
        backdrop-blur-md
        rounded-3xl
        shadow-lg
        border border-neutral-200/60
        p-6
      "
    >
      {/* Title */}
      <h3 className="font-outfit text-xl font-extrabold mb-5 text-neutral-900">
        Order Summary
      </h3>

      {/* Items */}
      <div className="space-y-3 text-sm font-openSans">
        {
          cartData.map((item, index) => (
            <div className="flex justify-between gap-4">
              <span className="text-neutral-700">
                {item.protein.type} {item.preparationStyle} {item.baseDish} × {item.quantity}
              </span>
              <span className="font-medium">₹{item.protein.price * item.quantity}</span>
            </div>
          ))
        }
      </div>

      {/* Divider */}
      <div className="my-5 h-px bg-neutral-200" />

      {/* Charges */}
      <div className="space-y-2 text-sm font-openSans">
        <div className="flex justify-between text-neutral-700">
          <span>Item Total</span>
          <span className="font-medium">₹{itemTotal}</span>
        </div>

        <div className="flex justify-between text-neutral-700">
          <span>Delivery Charges</span>
          <span className="font-medium">₹{itemTotal < 250 ? 20 : 0}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="my-5 h-px bg-neutral-200" />

      {/* Total */}
      <div className="flex justify-between items-center font-extrabold text-lg">
        <span>Payable Amount</span>
        <span className="text-neutral-900">₹{itemTotal < 250 ? itemTotal + 20 : itemTotal}</span>
      </div>

      {/* CTA */}
      <Link to="/order-status">
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="
          mt-6 w-full
          rounded-2xl
          bg-linear-to-r from-red-500 to-orange-400
          py-3
          text-lg
          font-montserrat
          font-semibold
          text-white
          shadow-md
          hover:shadow-xl
          transition
        "
      >
        Place Order
      </motion.button>
      </Link>

      {/* Trust hint */}
      <p className="mt-3 text-xs text-neutral-500 text-center">
        🔒 Secure checkout • No hidden charges
      </p>
    </motion.aside>
  )
}
