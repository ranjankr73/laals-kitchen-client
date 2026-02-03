import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

import ModalOverlay from "./ModalOverlay"
import ModalHeader from "./ModalHeader"
import LivePreview from "./LivePreview"
import MenuItemForm from "./MenuItemForm"
import ModalFooter from "./ModalFooter"

export default function AddEditMenuItemModal({
  open,
  onClose,
}) {
  const [previewName, setPreviewName] = useState("")
  const [previewPrice, setPreviewPrice] = useState(0)

  // ESC key close
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [onClose])

  return (
    <AnimatePresence>
      {open && (
        <ModalOverlay>
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="
            bg-white rounded-3xl shadow-2xl
            w-full max-w-lg
            max-h-[90vh]
            flex flex-col
            "

          >
            <div className="sticky top-0 bg-white z-10">
                <ModalHeader onClose={onClose} />
            </div>
            <LivePreview name={previewName} price={previewPrice} />
            <div className="overflow-y-auto px-6">
                <MenuItemForm
                    setPreviewName={setPreviewName}
                    setPreviewPrice={setPreviewPrice}
                />
            </div>
            <div className="sticky bottom-0 bg-white z-10">
                <ModalFooter onClose={onClose} />
            </div>
          </motion.div>
        </ModalOverlay>
      )}
    </AnimatePresence>
  )
}
