export default function ModalFooter({ onClose }) {
  return (
    <>
      <div className="px-6 text-xs text-neutral-400">
        Press <b>Esc</b> to close • <b>Enter</b> to save
      </div>

      <div className="flex justify-end gap-3 px-6 py-4 border-t">
        <button
          onClick={onClose}
          className="px-4 py-2 rounded-xl border"
        >
          Cancel
        </button>
        <button className="
          bg-linear-to-r from-red-500 to-orange-400
          text-white px-6 py-2 rounded-xl font-semibold
        ">
          Save Item
        </button>
      </div>
    </>
  )
}
