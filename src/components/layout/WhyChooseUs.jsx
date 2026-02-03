import { motion } from "framer-motion"

export default function WhyChooseUs() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="
        relative overflow-hidden
        max-w-7xl mx-auto
        px-6 pb-0
        grid md:grid-cols-2 items-end gap-4
        rounded-3xl
        bg-linear-to-br from-amber-400 via-orange-400 to-rose-400
        shadow-2xl
      "
    >
      {/* Decorative glow */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-white/20 rounded-full blur-3xl" />

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        viewport={{ once: true }}
        className="
          relative
          flex justify-center md:justify-start
          self-end
        "
      >
        <motion.img
          src="/images/chef.png"
          alt="Chef"
          className="
            w-96 h-104
            object-contain
            drop-shadow-2xl
            translate-y-8
          "
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 180 }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
        className="relative z-10 pb-10"
      >
        <motion.h3
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.6 }}
          className="
            font-outfit
            text-3xl md:text-4xl
            font-extrabold
            text-white
            mb-5
            leading-tight
          "
        >
          Why People <span className="text-neutral-900">Choose Us</span>?
        </motion.h3>

        <motion.ul
          className="font-openSans space-y-3 text-neutral-900 text-xl"
        >
          {[
            "🍜 Freshly cooked after every order",
            "🌙 Open late night from 7 PM – 3 AM",
            "🍽️ Variety of menu options",
            "🌿 Hygienic packaging and handling",
            "❤️ Loved by college communities"
          ].map((item, index) => (
            <motion.li
              key={index}
              variants={{
                hidden: { opacity: 0, x: 20 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3"
              whileHover={{ x: 6 }}
            >
              <span>{item}</span>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </motion.section>
  )
}
