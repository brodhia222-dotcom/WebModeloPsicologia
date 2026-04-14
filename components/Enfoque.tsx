"use client";

import { motion, type Variants } from "framer-motion";

const pillars = [
  {
    number: "01",
    title: "[Pilar 1]",
    description: "Descripción del primer pilar de la metodología. Explicá en qué consiste este aspecto del enfoque terapéutico de forma clara y accesible.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "[Pilar 2]",
    description: "Descripción del segundo pilar. Qué herramientas o perspectivas trabaja desde este aspecto del enfoque y cómo beneficia a la paciente.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "[Pilar 3]",
    description: "Descripción del tercer pilar. Los cambios concretos que la paciente puede esperar al trabajar desde este enfoque terapéutico.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
];

const rowVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, rotateX: 10 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

export default function Enfoque() {
  return (
    <section id="enfoque" className="bg-[#2C3E35] py-28 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16"
        >
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#A8C4B0] uppercase mb-4"
          >
            <span className="w-6 h-px bg-[#A8C4B0]" />
            Mi enfoque
          </motion.span>
          <div className="grid md:grid-cols-2 gap-6 items-end">
            <h2
              className="text-4xl md:text-5xl font-light text-[#FAF7F2] leading-[1.1]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              ¿Qué es la{" "}
              <em className="text-[#A8C4B0] not-italic">[Orientación<br />Terapéutica]</em>?
            </h2>
            <p className="text-[#A8C4B0] leading-relaxed text-base">
              [Párrafo introductorio sobre la metodología. Explicá en qué consiste el enfoque
              terapéutico, de dónde viene y por qué elegiste trabajar desde este lugar.
              Sin tecnicismos, en lenguaje cercano y accesible.]
            </p>
          </div>
        </motion.div>

        {/* Alternating rows */}
        <motion.div
          className="flex flex-col gap-0"
          variants={rowVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {pillars.map((p, i) => (
            <motion.div
              key={p.number}
              variants={itemVariants}
              whileHover={{ x: i % 2 === 0 ? 6 : -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className={`group flex items-start gap-8 py-10 border-b border-[#4A7660]/40 last:border-b-0 ${
                i % 2 === 0 ? "" : "md:flex-row-reverse text-right"
              }`}
            >
              {/* Big number */}
              <motion.span
                className="text-7xl md:text-8xl font-light text-[#4A7660]/30 leading-none flex-shrink-0 select-none"
                style={{ fontFamily: "var(--font-serif)" }}
                whileHover={{ color: "rgba(168,196,176,0.5)" }}
                transition={{ duration: 0.3 }}
                aria-hidden="true"
              >
                {p.number}
              </motion.span>

              {/* Content */}
              <div className="flex-1 pt-2">
                <div className={`flex items-center gap-3 mb-3 ${i % 2 === 0 ? "" : "md:justify-end"}`}>
                  <motion.div
                    className="text-[#A8C4B0]"
                    whileHover={{ scale: 1.2, rotate: i % 2 === 0 ? -8 : 8 }}
                    transition={{ type: "spring", stiffness: 350, damping: 15 }}
                  >
                    {p.icon}
                  </motion.div>
                  <h3
                    className="text-2xl font-light text-[#FAF7F2]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {p.title}
                  </h3>
                </div>
                <p className="text-[#8AA890] text-sm leading-relaxed max-w-md">
                  {p.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
