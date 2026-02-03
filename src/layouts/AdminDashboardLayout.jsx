import { Outlet } from "react-router-dom"
import SidebarNav from "../components/layout/admin/SidebarNav"

export default function AdminDashboardLayout() {
  return (
    <div className="min-h-screen bg-neutral-100 flex">
      {/* Sidebar */}
      <SidebarNav />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
