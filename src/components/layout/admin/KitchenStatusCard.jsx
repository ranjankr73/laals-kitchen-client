import { motion } from "framer-motion"

export default function KitchenStatusCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-md p-6 space-y-4"
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg">Kitchen Status</h3>
          <p className="text-sm text-neutral-500">
            Automatically controlled by schedule
          </p>
        </div>

        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
          OPEN NOW
        </span>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Weekly Closed Day
        </label>
        <select className="w-full border rounded-xl px-4 py-2">
          <option>Monday (Closed)</option>
          <option>Tuesday</option>
          <option>Wednesday</option>
          <option>Thursday</option>
          <option>Friday</option>
          <option>Saturday</option>
          <option>Sunday</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1">
            Opens At
          </label>
          <input type="time" value="19:00" className="w-full border rounded-xl px-4 py-2" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">
            Closes At
          </label>
          <input type="time" value="03:00" className="w-full border rounded-xl px-4 py-2" />
        </div>
      </div>
    </motion.div>
  )
}
