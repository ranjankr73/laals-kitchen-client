import { motion, AnimatePresence } from "framer-motion"
import CartItemCard from "./CartItemCard"
import { useSelector } from "react-redux"

export default function CartItemsPanel() {
  const { cartData } = useSelector((state) => state.cart);

  return (
    <div
      className="
        h-[calc(100vh-200px)]
        overflow-y-auto
        pr-3
      "
    >
      <AnimatePresence>
        <motion.div
          layout
          className="flex flex-col gap-5"
        >
           {cartData.map((item, index) => (
          <CartItemCard key={index} item={item} />
        ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
