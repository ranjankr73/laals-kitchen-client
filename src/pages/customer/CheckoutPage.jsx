import { motion } from "framer-motion"

import StatusBanner from "../../components/common/StatusBanner"
import CheckoutHeader from "../../components/layout/CheckoutHeader"
import DeliveryDetailsCard from "../../components/layout/DeliveryDetailsCard"
import PaymentMethodCard from "../../components/layout/PaymentMethodCard"
import OrderNoteCard from "../../components/layout/OrderNoteCard"
import OrderSummaryCard from "../../components/layout/OrderSummaryCard"

export default function CheckoutPage() {
  return (
    <div className="relative min-h-screen bg-[#FFF1E8] text-neutral-900">
      
      {/* Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-lg h-128 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-md h-112 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-120 h-120 bg-amber-300/20 rounded-full blur-3xl" />
      </div>

      {/* Sticky Header Stack */}
      <div className="sticky top-0 z-100">
        <StatusBanner />
        <CheckoutHeader />
      </div>

      {/* Page Content */}
      <motion.main
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="
          relative z-10
          max-w-7xl mx-auto
          px-6 py-10
        "
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
          
          {/* LEFT: Details */}
          <div className="flex flex-col gap-6">
            <DeliveryDetailsCard />
            <PaymentMethodCard />
            <OrderNoteCard />
          </div>

          {/* RIGHT: Sticky Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            className="h-fit lg:sticky lg:top-28"
          >
            <OrderSummaryCard />
          </motion.div>

        </div>
      </motion.main>
    </div>
  )
}
