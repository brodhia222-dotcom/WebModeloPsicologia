"use client";

import { motion, type Variants } from "framer-motion";

const credentials = [
  "[Universidad]",
  "MP XXXXX",
  "[Orientación]",
  "[Público]",
  "Virtual",
];

const pillVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -3 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.4, delay: 0.4 + i * 0.08, ease: "easeOut" },
  }),
};

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="bg-[#FAF7F2] py-28 px-6 overflow-hidden">
      {/* Wave top divider */}
      <div className="relative -mt-28 mb-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 40 C360 80 1080 0 1440 40 L1440 0 L0 0 Z" fill="#FAF7F2" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-5 gap-12 lg:gap-20 items-center">

          {/* Text — 3 cols */}
          <div className="md:col-span-3 order-2 md:order-1">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#7B9E87] uppercase mb-4"
            >
              <span className="w-6 h-px bg-[#7B9E87]" />
              Sobre mí
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-light text-[#1E2D2A] mb-6 leading-[1.1]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Hola, soy{" "}
              <em className="text-[#7B9E87] not-italic">[Nombre]</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-[#6B7B70] leading-relaxed mb-4 text-base md:text-lg"
            >
              Soy psicóloga egresada de{" "}
              <strong className="text-[#2C3E35] font-medium">[Universidad]</strong>.
              Trabajo con [público objetivo] desde un enfoque basado en la{" "}
              <strong className="text-[#2C3E35] font-medium">[Orientación terapéutica]</strong>,
              acompañándote a construir una vida más plena y significativa.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="text-[#6B7B70] leading-relaxed mb-8 text-base"
            >
              [Texto personalizado de la profesional. Contá brevemente tu historia, qué te llevó
              a dedicarte a la psicología y cuál es tu forma de acompañar a tus pacientes.]
            </motion.p>

            {/* Pills */}
            <div className="flex flex-wrap gap-2" role="list" aria-label="Credenciales">
              {credentials.map((c, i) => (
                <motion.span
                  key={c}
                  role="listitem"
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={pillVariants}
                  whileHover={{ scale: 1.07, backgroundColor: "#7B9E87", color: "#FFFFFF", borderColor: "#7B9E87" }}
                  transition={{ duration: 0.18 }}
                  className="bg-[#EFE8DE] border border-[#D4C9BD] text-[#4A7660] text-xs font-medium px-4 py-1.5 rounded-full cursor-default"
                >
                  {c}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Photo — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="md:col-span-2 order-1 md:order-2 flex justify-center md:justify-end"
          >
            <div className="relative">
              {/* Decorative rectangle behind */}
              <motion.div
                className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl bg-[#A8C4B0]/30 border border-[#A8C4B0]/40"
                initial={{ opacity: 0, x: 10, y: 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                aria-hidden="true"
              />
              {/* Photo frame */}
              <motion.div
                className="relative w-64 h-72 rounded-3xl bg-[#EFE8DE] overflow-hidden flex items-center justify-center border border-[#D4C9BD]"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                aria-label="Foto de la profesional (placeholder)"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/25 to-white/0"
                  style={{ transform: "skewX(-15deg)" }}
                  animate={{ x: ["-120%", "200%"] }}
                  transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 7, ease: "easeInOut" }}
                  aria-hidden="true"
                />
                <div className="flex flex-col items-center gap-2 z-10">
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#A8C4B0" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span className="text-sm font-medium text-[#A8C4B0]">Foto</span>
                </div>
              </motion.div>

              {/* Corner terracotta accent */}
              <motion.div
                className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-[#C4714A]/25 border border-[#C4714A]/40"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 16, delay: 0.5 }}
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
