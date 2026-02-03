import { NavLink } from "react-router-dom"
import { motion } from "framer-motion"

const navItems = [
  { name: "Orders", path: "/admin/orders", icon: "📦" },
  { name: "Menu", path: "/admin/menu", icon: "🍜" },
  { name: "Business Settings", path: "/admin/settings", icon: "⚙️" },
]

export default function SidebarNav() {
  return (
    <aside className="
      w-64
      bg-white
      border-r
      px-4 py-6
      sticky top-0 h-screen
    ">
      {/* Brand */}
      <div className="mb-8 px-2">
        <h1 className="text-xl font-extrabold text-red-600">
          Laal’s Kitchen
        </h1>
        <p className="text-xs text-neutral-500">
          Admin Dashboard
        </p>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `
              flex items-center gap-3
              px-4 py-3 rounded-xl
              text-sm font-semibold
              transition
              ${
                isActive
                  ? "bg-red-50 text-red-600"
                  : "text-neutral-700 hover:bg-neutral-100"
              }
            `
            }
          >
            <motion.span
              whileHover={{ scale: 1.1 }}
              className="text-lg"
            >
              {item.icon}
            </motion.span>
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
