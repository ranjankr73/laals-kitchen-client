import { motion } from "framer-motion"

const steps = [
  {
    icon: "📱",
    title: "Choose Your Food",
    desc: "Browse our late-night menu and pick your favourites.",
  },
  {
    icon: "🍳",
    title: "We Cook Fresh",
    desc: "Every order is prepared fresh after you place it.",
  },
  {
    icon: "🛵",
    title: "Fast Delivery",
    desc: "Hot food delivered quickly to your hostel or flat.",
  },
]

export default function HowItWorks() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
      className="px-6 py-20 max-w-7xl mx-auto"
    >
      {/* Heading */}
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="
          font-outfit
          text-3xl md:text-4xl
          font-extrabold
          text-center
          mb-16
          text-neutral-900
        "
      >
        How It Works <span className="text-amber-500">🍽️</span>
      </motion.h3>

      {/* Steps */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.25,
            },
          },
        }}
        className="relative grid md:grid-cols-3 gap-12"
      >
        {/* Connecting line */}
        <div className="hidden md:block absolute top-14 left-1/6 right-1/6 h-1 bg-linear-to-r from-amber-400 via-orange-400 to-rose-400 rounded-full" />

        {steps.map((step, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="
              relative
              bg-white
              rounded-3xl
              shadow-lg
              p-8
              text-center
              hover:shadow-2xl
              transition-shadow
            "
          >
            {/* Step indicator */}
            <div
              className="
                mx-auto
                mb-6
                w-16 h-16
                flex items-center justify-center
                rounded-full
                bg-linear-to-br from-amber-400 to-orange-500
                text-3xl
                shadow-md
              "
            >
              {step.icon}
            </div>

            <h4 className="font-montserrat text-xl font-bold mb-3 text-neutral-900">
              {step.title}
            </h4>

            <p className="font-openSans text-neutral-600 text-sm leading-relaxed">
              {step.desc}
            </p>

            {/* Step number */}
            <span
              className="
                absolute -top-4 -right-4
                w-10 h-10
                rounded-full
                bg-neutral-900
                text-white
                flex items-center justify-center
                font-bold
              "
            >
              {index + 1}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}
