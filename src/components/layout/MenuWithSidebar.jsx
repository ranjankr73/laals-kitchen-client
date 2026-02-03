import { motion } from "framer-motion"
import MenuItemsPanel from "./MenuItemsPanel"
import { useDispatch, useSelector } from "react-redux"
import { setActiveBaseDish } from "../../redux/slice/menuSlice.js"

export default function MenuWithSidebar() {
  const dispatch = useDispatch();
  const { menuData, activeBaseDish } = useSelector((state) => state.menu);

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-[220px_1fr] gap-10">
        
        {/* LEFT SIDEBAR */}
        <aside className="sticky top-28 self-start">
          <div className="flex flex-col gap-3">
            {menuData.map((item) => {
              return (
                <motion.button
                  key={item.baseDish}
                  onClick={() => dispatch(setActiveBaseDish(item.baseDish))}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    px-5 py-3 rounded-2xl text-left font-montserrat font-semibold
                    transition
                    ${
                      activeBaseDish === item.baseDish
                        ? "bg-linear-to-r from-red-500 to-orange-400 text-white shadow-lg"
                        : "bg-white text-neutral-700 shadow hover:bg-neutral-100"
                    }
                  `}
                >
                  {item.baseDish}
                </motion.button>
              )
            })}
          </div>
        </aside>

        {/* RIGHT CONTENT */}
        <MenuItemsPanel />
      </div>
    </section>
  )
}
