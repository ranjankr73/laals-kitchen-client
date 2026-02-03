import BusinessSettingsHeader from "../../components/layout/admin/BusinessSettingHeader"
import KitchenStatusCard from "../../components/layout/admin/KitchenStatusCard"
import DeliveryChargesCard from "../../components/layout/admin/DeliveryChargesCard"
import MinimumOrderCard from "../../components/layout/admin/MinimumOrderCard"
import WhatsAppSettingCard from "../../components/layout/admin/WhatsappSettingCard"
import AutoSaveIndicator from "../../components/layout/admin/AutoSaveIndicator"

export default function BusinessSettingPage() {
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <BusinessSettingsHeader />

      <section className="max-w-3xl mx-auto px-6 py-8 space-y-6">
        <KitchenStatusCard />
        <DeliveryChargesCard />
        <MinimumOrderCard />
        <WhatsAppSettingCard />
      </section>

      <AutoSaveIndicator />
    </div>
  )
}
