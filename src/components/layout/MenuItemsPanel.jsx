import { AnimatePresence, motion } from "framer-motion"
import MenuItemCard from "./MenuItemCard"
import { useSelector } from "react-redux"


export default function MenuItemsPanel() {
  const { menuData, activeBaseDish } = useSelector((state) => state.menu);

  return (
    <div
      className="
        h-[calc(100vh-160px)]
        overflow-y-auto
        pr-2
      "
    >
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-6"
        >
          {menuData[menuData?.findIndex((item) => item.baseDish == activeBaseDish)]?.preparationStyles.map((item, index) => {
            return <MenuItemCard key={index} item={item} />
      })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
