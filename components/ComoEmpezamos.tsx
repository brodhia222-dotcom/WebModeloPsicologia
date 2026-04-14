"use client";

import { motion, type Variants } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Primer contacto",
    description: "Completás el formulario o escribís por el medio que prefieras. Te respondo en menos de 24 horas.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Primera consulta",
    description: "Nos encontramos 50 minutos para conocernos y ver si podemos trabajar juntos/as.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Tu proceso",
    description: "Definimos juntos/as la frecuencia y modalidad. Construimos un espacio personalizado para vos.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.16, ease: "easeOut" },
  }),
};

export default function ComoEmpezamos() {
  return (
    <section id="como-empezamos" className="bg-[#EFE8DE] py-28 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#7B9E87] uppercase mb-4"
          >
            <span className="w-5 h-px bg-[#7B9E87]" />
            El proceso
            <span className="w-5 h-px bg-[#7B9E87]" />
          </motion.span>
          <h2
            className="text-4xl md:text-5xl font-light text-[#1E2D2A] leading-[1.1]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            ¿Cómo <em className="text-[#7B9E87] not-italic">empezamos</em>?
          </h2>
        </motion.div>

        {/* Horizontal stepper */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-[52px] left-[16.66%] right-[16.66%] h-px overflow-hidden" aria-hidden="true">
            <motion.div
              className="h-full bg-gradient-to-r from-[#A8C4B0] via-[#7B9E87] to-[#A8C4B0]"
              initial={{ scaleX: 0, originX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.0, ease: "easeOut", delay: 0.3 }}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                custom={i}
                variants={stepVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="flex flex-col items-center text-center"
              >
                {/* Circle */}
                <motion.div
                  className="relative mb-6 flex items-center justify-center w-[104px] h-[104px]"
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                >
                  {/* Outer ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border border-[#A8C4B0]/60"
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.2 + i * 0.16 }}
                    aria-hidden="true"
                  />
                  {/* Inner circle */}
                  <motion.div
                    className="w-[76px] h-[76px] rounded-full bg-white border border-[#D4C9BD] flex items-center justify-center shadow-sm"
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.1 + i * 0.16 }}
                  >
                    <div className="text-[#7B9E87]">{step.icon}</div>
                  </motion.div>
                </motion.div>

                {/* Number */}
                <span
                  className="text-xs font-semibold tracking-[0.18em] text-[#A8C4B0] uppercase mb-2"
                >
                  {step.number}
                </span>

                {/* Title */}
                <h3
                  className="text-xl font-light text-[#1E2D2A] mb-3"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[#6B7B70] text-sm leading-relaxed max-w-[200px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="text-center mt-14"
        >
          <motion.a
            href="#contacto"
            whileHover={{ scale: 1.04, backgroundColor: "#4A7660" }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="inline-block bg-[#7B9E87] text-white font-medium px-10 py-3.5 rounded-full text-sm cursor-pointer"
          >
            Quiero empezar
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
