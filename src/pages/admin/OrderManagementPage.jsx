import OrdersHeader from "../../components/layout/admin/OrdersHeader"
import OrdersColumn from "../../components/layout/admin/OrdersColumn"
import RefreshOrdersButton from "../../components/layout/admin/RefreshOrdersButton"

export default function OrderManagementPage() {
  const newOrders = [
    {
      orderId: "Order #LK-20341",
      items: [
        "Chicken Classic Fried Rice × 1",
        "Burnt Garlic Noodles × 1",
      ],
      total: 330,
    },
  ]

  const preparingOrders = [
    {
      orderId: "Order #LK-20339",
      items: ["Chicken Fried Rice"],
    },
  ]

  const deliveryOrders = [
    {
      orderId: "Order #LK-20335",
      total: 280,
    },
  ]

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <OrdersHeader />

      <section className="max-w-7xl mx-auto px-4 py-6 grid md:grid-cols-3 gap-6">
        <OrdersColumn
          title="🆕 New Orders"
          orders={newOrders}
          status="new"
        />
        <OrdersColumn
          title="🍳 Preparing"
          orders={preparingOrders}
          status="preparing"
        />
        <OrdersColumn
          title="🛵 Out for Delivery"
          orders={deliveryOrders}
          status="delivery"
        />
      </section>

      <RefreshOrdersButton />
    </div>
  )
}
