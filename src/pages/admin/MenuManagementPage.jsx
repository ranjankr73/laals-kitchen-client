import { motion } from "framer-motion"
import { useState } from "react"
import AddEditMenuItemModal from "../../components/layout/admin/AddEditMenuItemModal"

export default function MenuManagementPage() {
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState(true)

  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-red-600">
              Menu Management
            </h1>
            <p className="text-xs text-neutral-500">
              Manage dishes, prices & availability
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            className="
              bg-linear-to-r from-red-500 to-orange-400
              text-white px-4 py-2 rounded-xl font-semibold
              shadow-md
            "
          >
            ➕ Add New Item
          </motion.button>
        </div>
      </motion.header>

      <AddEditMenuItemModal open={open} onClose={() => setOpen(false)} />

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex flex-wrap gap-3 items-center">
          <select className="border rounded-xl px-4 py-2 text-sm">
            <option>All Categories</option>
            <option>Fried Rice</option>
            <option>Noodles</option>
            <option>Rolls</option>
          </select>

          <select className="border rounded-xl px-4 py-2 text-sm">
            <option>All Status</option>
            <option>Available</option>
            <option>Unavailable</option>
          </select>

          <input
            type="text"
            placeholder="Search item..."
            className="border rounded-xl px-4 py-2 text-sm"
          />

          <div className="ml-auto flex gap-2">
            <button className="bg-neutral-900 text-white px-4 py-2 rounded-xl text-sm">
              Disable Selected
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm">
              Enable Selected
            </button>
          </div>
        </div>
      </section>

      {/* Table */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-6 py-6"
      >
        <div className="bg-white rounded-2xl shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-neutral-100">
              <tr>
                <th className="px-4 py-3"><input type="checkbox" /></th>
                <th className="text-left px-4 py-3">Dish</th>
                <th className="text-left px-4 py-3">Style</th>
                <th className="text-left px-4 py-3">Protein</th>
                <th className="text-left px-4 py-3">Price (₹)</th>
                <th className="text-left px-4 py-3">Available</th>
                <th className="text-left px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* Row */}
              <tr className="border-t hover:bg-neutral-50 transition">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3 font-semibold">Fried Rice</td>
                <td className="px-4 py-3">Classic</td>
                <td className="px-4 py-3">Chicken</td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    defaultValue={180}
                    onChange={() => setSaved(false)}
                    className="w-20 border rounded-lg px-2 py-1"
                  />
                </td>
                <td className="px-4 py-3">
                  <input type="checkbox" defaultChecked />
                </td>
                <td className="px-4 py-3 flex gap-3 items-center">
                  <span className="text-xs text-neutral-400">
                    Updated 2m ago
                  </span>
                  <button className="text-blue-600">Edit</button>
                  <button className="text-red-600">Delete</button>
                </td>
              </tr>

              {/* Row */}
              <tr className="border-t bg-neutral-50 hover:bg-neutral-100 transition">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3 font-semibold">Noodles</td>
                <td className="px-4 py-3">Burnt Garlic</td>
                <td className="px-4 py-3">Veg</td>
                <td className="px-4 py-3">
                  <input
                    type="number"
                    defaultValue={130}
                    onChange={() => setSaved(false)}
                    className="w-20 border rounded-lg px-2 py-1"
                  />
                </td>
                <td className="px-4 py-3">
                  <input type="checkbox" defaultChecked />
                </td>
                <td className="px-4 py-3 flex gap-3">
                  <button className="text-blue-600">Edit</button>
                  <button className="text-red-600">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* Save Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: saved ? 0 : 1, y: saved ? 20 : 0 }}
        className="
          fixed bottom-4 left-1/2 -translate-x-1/2
          bg-neutral-900 text-white
          px-6 py-3 rounded-full shadow-lg text-sm
        "
      >
        Changes saved automatically ✓
      </motion.div>

      {/* Footer Hint */}
      <div className="text-center text-xs text-neutral-500 pb-6">
        Changes are saved instantly and reflect on the customer app
      </div>
    </div>
  )
}
