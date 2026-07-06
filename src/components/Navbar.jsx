import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ArrowPillButton from "./ArrowPillButton";
import logo from "../assets/butterflysodalogo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Flavors", href: "#flavors" },
  { label: "Products", href: "#products" },
  { label: "Mixology", href: "#mixology" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8F5]/80 backdrop-blur-xl border-b border-white/30">
      <nav className="max-w-5xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-white shadow-lg overflow-hidden flex items-center justify-center">
            <img
              src={logo}
              alt="Butterfly Soda Pub"
              className="w-12 h-12 object-contain"
            />
          </div>

          <div>
            <h1 className="font-anton text-2xl tracking-wide leading-none">
              BUTTERFLY
            </h1>

            <p className="uppercase tracking-[4px] text-xs font-semibold text-gray-500">
              SODA PUB
            </p>
          </div>
        </a>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-medium text-gray-700 hover:text-[#D72638] transition duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <div className="hidden lg:block">
          <ArrowPillButton
            href="#products"
            label="Shop Now"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white shadow-xl"
          >
            <div className="max-w-5xl mx-auto px-6 py-6">

              <ul className="space-y-5">

                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block text-lg font-medium text-gray-700 hover:text-[#D72638]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}

              </ul>

              <div className="mt-8">
                <ArrowPillButton
                  href="#products"
                  label="Shop Now"
                />
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}