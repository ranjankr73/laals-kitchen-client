export default function LivePreview({
  name,
  price,
}) {
  return (
    <div className="mx-6 mt-5 bg-neutral-100 rounded-xl p-4 text-sm">
      <p className="text-neutral-500">Live Preview</p>
      <p className="font-semibold mt-1">
        {name || "Item Name"} – ₹{price || "--"}
      </p>
    </div>
  )
}
