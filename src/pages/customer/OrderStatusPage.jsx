import OrderStatusHeader from "../../components/layout/OrderStatusHeader"
import OrderSuccessCard from "../../components/layout/OrderSuccessCard"
import OrderProgressTracker from "../../components/layout/OrderProgressTracker"
import ETASection from "../../components/layout/ETASection"
import OrderQuickActions from "../../components/layout/OrderQuickActions"
import OrderHelpText from "../../components/layout/OrderHelpText"

export default function OrderStatusPage() {
  return (
    <div className="relative min-h-screen bg-[#FFF1E8] text-neutral-900">
      
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-lg h-128 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-md h-112 bg-red-500/20 rounded-full blur-3xl" />
      </div>

      <div className="sticky top-0 z-100">
        <OrderStatusHeader />
      </div>

      <main className="relative z-10 max-w-3xl mx-auto px-6 py-10 space-y-6">
        <OrderSuccessCard />
        <OrderProgressTracker />
        <ETASection />
        <OrderQuickActions />
        <OrderHelpText />
      </main>
    </div>
  )
}
