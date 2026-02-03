import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-neutral-900 text-neutral-300">
      {/* Top gradient line */}
      <div className="h-1 bg-linear-to-r from-red-500 via-orange-500 to-rose-500" />

      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-12 md:grid-cols-4">
        {/* Brand */}
        <div>
          <h2 className="font-outfit text-3xl font-extrabold text-white">
            Laal<span className="text-red-500">’s</span> Kitchen
          </h2>

          <p className="font-openSans text-sm mt-4 text-neutral-400 leading-relaxed">
            Late-night Chinese food made fresh for college cravings 🌙🍜
          </p>

          <p className="font-openSans text-sm mt-3 text-neutral-500">
            Open <span className="text-neutral-300 font-medium">Tue–Sun</span> • 7 PM – 3 AM
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-montserrat text-white font-semibold mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            {["Home", "Menu", "Order Status", "Contact"].map((item, index) => (
              <li
                key={index}
                className="
                  cursor-pointer
                  text-neutral-400
                  hover:text-white
                  transition
                "
              >
                <Link to={
                item === "Home" ? "/" : `/${item.toLowerCase().replace(/ /g, "-")}`
              } >
                {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-montserrat text-white font-semibold mb-4">
            Support
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="text-neutral-400">
              WhatsApp:
              <span className="ml-1 text-green-400 font-semibold">
                +91 XXXXX XXXXX
              </span>
            </li>

            <li className="text-neutral-500">
              Call us if your order is delayed
            </li>

            <li className="text-neutral-600 italic">
              No spam, only food ❤️
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-montserrat text-white font-semibold mb-4">
            Follow Us
          </h3>

          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2 cursor-pointer hover:text-white transition">
              <span className="text-lg">📸</span> Instagram
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-white transition">
              <span className="text-lg">💬</span> WhatsApp
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-white transition">
              <span className="text-lg">📍</span> Google Maps
            </li>
            <li className="flex items-center gap-2 cursor-pointer hover:text-white transition">
              <span className="text-lg">📞</span> Call Us
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800 py-5 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()}{" "}
        <span className="text-neutral-400 font-medium">
          Laal’s Kitchen
        </span>
        . All rights reserved.
      </div>
    </footer>
  )
}
