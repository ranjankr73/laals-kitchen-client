import StatusBanner from "../../components/common/StatusBanner"
import MenuHeader from "../../components/layout/MenuHeader"
import SearchBar from "../../components/layout/SearchBar"
import MenuWithSidebar from "../../components/layout/MenuWithSidebar"
import { fetchMenuData } from "../../redux/slice/menuSlice"
import { useEffect } from "react"
import { useDispatch } from "react-redux"

export default function MenuPage() {
  const dispatch = useDispatch();

  useEffect(() => {
      dispatch(fetchMenuData());
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFF1E8] text-neutral-900">
      
      {/* Background Glows (same as Landing Page) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-lg h-128 bg-orange-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-md h-112 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-120 h-120 bg-amber-300/20 rounded-full blur-3xl" />
      </div>

      {/* Sticky Header Stack */}
      <div className="sticky top-0 z-100">
        <StatusBanner />
        <MenuHeader />
        <SearchBar />
      </div>

      {/* Scrollable Menu Content */}
      <main className="relative z-10 pt-6">
        <MenuWithSidebar />
      </main>
    </div>
  )
}
