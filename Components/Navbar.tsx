
"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },

  { name: "Skills", href: "#skills" },
   { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
 
    { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  const linkStyle = (isActive: boolean) =>
    `relative px-4 py-2.5 rounded-full text-[13px] font-bold tracking-[0.5px] transition-all duration-300 ${
      isActive
        ? "text-transparent bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text"
        : "text-gray-400 hover:text-cyan-300"
    }`;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-6xl"
    >
      {/* Navbar Border Glow */}
      <div className="p-[1px] rounded-full bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 shadow-[0_0_25px_rgba(34,211,238,0.12)]">
        <div className="relative flex items-center justify-between px-5 md:px-8 py-3 rounded-full bg-[#101016]/95 backdrop-blur-2xl">

          {/* Logo */}
          <Link
            href="#home"
            onClick={() => setActive("Home")}
            className="text-2xl font-extrabold tracking-tight"
          >
            Shah
            <span className="bg-gradient-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
              Zeb.
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActive(link.name)}
                className={linkStyle(active === link.name)}
              >
                {active === link.name && (
                  <motion.span
                    layoutId="activeNavbar"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-400/15 border border-cyan-400/20"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 25,
                    }}
                  />
                )}

                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </div>

          {/* Let's Talk Button */}
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-sm font-bold transition-all duration-300 shadow-lg shadow-purple-500/20 hover:shadow-cyan-400/20"
          >
            Let's Talk
            <ArrowUpRight size={17} />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-full border border-cyan-400/30 text-cyan-300 hover:bg-purple-500/20 transition"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 p-3 rounded-2xl border border-cyan-400/20 bg-[#101016]/95 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.4)]"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActive(link.name);
                  setMenuOpen(false);
                }}
                className={`block px-5 py-3 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 ${
                  active === link.name
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300 border border-cyan-400/20 bg-cyan-400/5"
                    : "text-gray-300 hover:text-cyan-300 hover:bg-white/5"
                }`}
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 mt-3 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-bold text-sm"
            >
              Let's Talk
              <ArrowUpRight size={17} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
