import { motion } from "framer-motion"
import CartHeader from "../../components/layout/CartHeader"
import CartItemsPanel from "../../components/layout/CartItemsPanel"
import CartPriceSummary from "../../components/layout/CartPriceSummary"
import StatusBanner from "../../components/common/StatusBanner"
import { useSelector } from "react-redux"

export default function CartPage() {
  const { itemTotal } = useSelector((state) => state.cart);

  return (
    <div className="relative min-h-screen bg-[#FFF1E8] text-neutral-900">
      
      {/* Background Glows (consistent with other pages) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-lg h-128 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-md h-112 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-120 h-120 bg-amber-300/20 rounded-full blur-3xl" />
      </div>

      {/* Sticky Header */}

      <div className="sticky top-0 z-100">
          <StatusBanner />
          <CartHeader/>
      </div>

      {/* Page Content */}
      {itemTotal > 0 ? 
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="
            relative z-10
            max-w-7xl mx-auto
            px-6 py-10
          "
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
            
            {/* LEFT: Scrollable Cart Items */}
            <CartItemsPanel/>

            {/* RIGHT: Price Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <CartPriceSummary />
            </motion.div>

          </div>
        </motion.main>
        : <div>No Item in Cart yet</div>
      }
    </div>
  )
}
