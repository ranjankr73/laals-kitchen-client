export default function ModalHeader({ onClose }) {
  return (
    <div className="flex justify-between items-center px-6 py-4 border-b">
      <div>
        <h2 className="text-xl font-extrabold text-red-600">
          Add / Edit Menu Item
        </h2>
        <p className="text-xs text-neutral-500">
          This will be visible to customers
        </p>
      </div>

      <button
        onClick={onClose}
        className="text-neutral-500 text-2xl hover:text-neutral-700"
      >
        ×
      </button>
    </div>
  )
}
