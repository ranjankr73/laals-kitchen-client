export default function MenuItemForm({
  setPreviewName,
  setPreviewPrice,
}) {
  return (
    <div className="px-6 py-5 space-y-5">
      {/* Base Dish */}
      <div>
        <label className="block text-sm font-semibold mb-1">Base Dish</label>
        <select className="w-full border rounded-xl px-4 py-2">
          <option>Select base dish</option>
          <option>Fried Rice</option>
          <option>Noodles</option>
          <option>Rolls</option>
        </select>
      </div>

      {/* Style */}
      <div>
        <label className="block text-sm font-semibold mb-1">
          Preparation Style
        </label>
        <input
          type="text"
          placeholder="Classic / Burnt Garlic / Schezwan"
          className="w-full border rounded-xl px-4 py-2"
          onChange={(e) => setPreviewName(e.target.value)}
        />
      </div>

      {/* Quick Variants */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Quick Variants
        </label>
        <div className="flex flex-wrap gap-2">
          {["Veg", "Egg", "Paneer", "Chicken"].map((v) => (
            <button
              key={v}
              type="button"
              className="border rounded-full px-4 py-1 text-sm hover:bg-neutral-100"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Protein */}
      <div>
        <label className="block text-sm font-semibold mb-1">Protein</label>
        <select className="w-full border rounded-xl px-4 py-2">
          <option>Select protein</option>
          <option>Veg</option>
          <option>Egg</option>
          <option>Paneer</option>
          <option>Chicken</option>
        </select>
      </div>

      {/* Price & Availability */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1">Price (₹)</label>
          <input
            type="number"
            placeholder="Enter price"
            className="w-full border rounded-xl px-4 py-2"
            onChange={(e) => setPreviewPrice(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">Available</label>
          <input type="checkbox" defaultChecked className="mt-3" />
        </div>
      </div>

      {/* Hint */}
      <p className="text-xs text-neutral-500">
        Combination of Base Dish + Style + Protein should be unique
      </p>

      {/* Notes */}
      <div>
        <label className="block text-sm font-semibold mb-1">
          Internal Notes (optional)
        </label>
        <textarea
          rows={2}
          placeholder="Any notes for staff"
          className="w-full border rounded-xl px-4 py-2"
        />
      </div>
    </div>
  )
}
