"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Inicio",    href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Enfoque",  href: "#enfoque" },
  { label: "Servicios",href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FAF7F2]/96 backdrop-blur-md shadow-sm border-b border-[#D4C9BD]/60"
          : "bg-transparent"
      }`}
    >
      <nav
        className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between"
        style={{ height: "72px" }}
        aria-label="Navegación principal"
      >
        {/* Logo */}
        <a
          href="#inicio"
          className="flex items-center gap-2 group cursor-pointer"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {/* Leaf mark */}
          <motion.svg
            width="20" height="20" viewBox="0 0 24 24" fill="none"
            className="text-[#7B9E87]"
            whileHover={{ rotate: -15, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
            aria-hidden="true"
          >
            <path d="M12 2C6 2 2 8 2 14c0 4 2.5 7 6 8 1.5-3 2-6 4-8-2 3-2 6-1 9 1 .5 2 .7 3 .7 3.5 0 6.5-2.5 7.5-6 1-3.5-.5-8-2.5-10.5C17 5 14.5 2 12 2z"
              fill="currentColor" opacity="0.8" />
          </motion.svg>
          <span className="text-[#1E2D2A] text-lg font-light tracking-wide group-hover:text-[#4A7660] transition-colors duration-300">
            Nombre y Apellido
          </span>
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link, i) => (
            <li key={link.href}>
              <motion.a
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.4 }}
                className="group relative text-sm text-[#6B7B70] hover:text-[#1E2D2A] transition-colors duration-200 cursor-pointer py-1"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-px bg-[#7B9E87] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.a>
            </li>
          ))}
          <li>
            <motion.a
              href="#contacto"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              whileHover={{ scale: 1.04, backgroundColor: "#4A7660" }}
              whileTap={{ scale: 0.96 }}
              className="bg-[#7B9E87] text-white text-sm font-medium px-5 py-2 rounded-full cursor-pointer transition-colors duration-200"
            >
              Reservar sesión
            </motion.a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="md:hidden p-2 cursor-pointer flex flex-col gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          <span className={`block w-5 h-0.5 bg-[#1E2D2A] transition-all duration-200 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#1E2D2A] transition-all duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#1E2D2A] transition-all duration-200 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-[#FAF7F2]/98 border-t border-[#D4C9BD]/60 overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-5 gap-4">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block text-[#4A7660] font-medium py-1 transition-colors duration-200 hover:text-[#1E2D2A] cursor-pointer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="block bg-[#7B9E87] text-white text-center font-medium px-5 py-2.5 rounded-full hover:bg-[#4A7660] transition-colors duration-200 cursor-pointer"
                >
                  Reservar sesión
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
