import { motion } from "framer-motion"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, increaseQuantity, decreaseQuantity } from "../../redux/slice/cartSlice"; 

export default function CartItemCard({ item }) {
  const dispatch = useDispatch();
  // const { cartData } = useSelector((state) => state.cart);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="
        bg-white
        rounded-3xl
        shadow-md
        hover:shadow-xl
        p-6
        transition
      "
    >
      {/* Title & Price */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-montserrat text-xl font-bold">
            {item.preparationStyle} {item.baseDish} {item.protein.type}
          </h3>
        </div>
        <span className="font-semibold text-lg">₹{item.protein.price} * {item.quantity} = {item.protein.price * item.quantity}</span>
      </div>

      {/* Protein Selector */}
      {/* <div className="flex flex-wrap gap-3 mt-4">
        {item.proteins.map((p) => (
          <button
            key={p.label}
            onClick={() => setProtein(p.label)}
            className={`
              px-4 py-1.5 rounded-full text-sm font-semibold transition
              ${
                protein === p.label
                  ? "bg-red-500 text-white"
                  : "border text-neutral-600 hover:bg-neutral-100"
              }
            `}
          >
            {p.label} {p.extra && `+₹${p.extra}`}
          </button>
        ))}
      </div> */}

      {/* Extras */}
      {/* <div className="mt-4 flex flex-wrap gap-4 text-sm text-neutral-600">
        {item.extras.map((extra) => (
          <label key={extra.label} className="flex items-center gap-2">
            <input type="checkbox" />
            {extra.label} (+₹{extra.price})
          </label>
        ))}
      </div> */}

      {/* Quantity & CTA */}
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center border rounded-xl overflow-hidden">
          <button
            onClick={() => dispatch(decreaseQuantity(item))}
            className="px-4 py-2 text-lg font-bold hover:bg-neutral-100"
          >
            −
          </button>
          <span className="px-4 font-semibold">{item.quantity}</span>
          <button
            onClick={() => dispatch(increaseQuantity(item))}
            className="px-4 py-2 text-lg font-bold hover:bg-neutral-100"
          >
            +
          </button>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch(removeFromCart(item))}
          className="
            bg-linear-to-r from-red-500 to-orange-400
            text-white
            px-6 py-2.5
            rounded-xl
            font-semibold
            shadow-md
            hover:shadow-lg
          "
        >
          Remove from Cart
        </motion.button>
      </div>
    </motion.div>
  )
}
