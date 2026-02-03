import { motion } from "framer-motion";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slice/cartSlice";

export default function MenuItemCard({ item }) {
  const { activeBaseDish } = useSelector((state) => state.menu);
  const dispatch = useDispatch();

  const [activeProteinType, setActiveProteinType] = useState("Veg");
  const [activeProteinPrice, setActiveProteinPrice] = useState(100);

  function addToCartHelper(){
    return {
      baseDish: activeBaseDish,
      preparationStyle: item.style,
      protein: {
        type: activeProteinType,
        price: activeProteinPrice,
      },
      quantity: 1
    }
  }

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
            {item.style}
          </h3>
        </div>
        <span className="font-semibold text-lg">₹{activeProteinPrice}
        </span>
      </div>

      {/* Protein Selector */}
      <div className="flex flex-wrap gap-3 mt-4">
        {item.proteins.map((p, index) => (
          <button
            key={index}
            onClick={() => {
              setActiveProteinType(p.type);
              setActiveProteinPrice(p.price);
            }}
            className={`
              px-4 py-1.5 rounded-full text-sm font-semibold transition
              ${
                activeProteinType === p.type
                  ? "bg-red-500 text-white"
                  : "border text-neutral-600 hover:bg-neutral-100"
              }
            `}
          >
            {p.type} - ₹{p.price}
          </button>
        ))}
      </div>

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
        {/* <div className="flex items-center border rounded-xl overflow-hidden">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-2 text-lg font-bold hover:bg-neutral-100"
          >
            −
          </button>
          <span className="px-4 font-semibold">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-4 py-2 text-lg font-bold hover:bg-neutral-100"
          >
            +
          </button>
        </div> */}

        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => dispatch(addToCart(addToCartHelper()))}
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
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  )
}
