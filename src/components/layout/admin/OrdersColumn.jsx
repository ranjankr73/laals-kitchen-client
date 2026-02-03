import OrderCard from "./OrderCard"

export default function OrdersColumn({
  title,
  orders,
  status,
}) {
  return (
    <div>
      <h2 className="text-lg font-bold mb-4">{title}</h2>
      {orders.map((order) => (
        <OrderCard key={order.orderId} status={status} {...order} />
      ))}
    </div>
  )
}
