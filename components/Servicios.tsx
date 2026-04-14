"use client";

import { motion, type Variants } from "framer-motion";

const services = [
  {
    title: "Primera consulta",
    description: "Una conversación inicial sin compromiso para conocernos, entender qué te trae y ver si podemos trabajar juntos/as.",
    detail: "50 min · Virtual",
    tag: "Gratuita",
    large: true,
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    title: "Consulta individual",
    description: "Sesiones 1:1 en un espacio privado y seguro, adaptadas a tus necesidades.",
    detail: "50 min · Semanal",
    tag: null,
    large: false,
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: "Proceso terapéutico",
    description: "Un acompañamiento continuo y personalizado para construir herramientas para la vida.",
    detail: "Continuo · Virtual",
    tag: null,
    large: false,
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Servicios() {
  const [large, ...small] = services;

  return (
    <section id="servicios" className="bg-[#FAF7F2] py-28 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14"
        >
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#7B9E87] uppercase mb-4"
          >
            <span className="w-6 h-px bg-[#7B9E87]" />
            Servicios
          </motion.span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2
              className="text-4xl md:text-5xl font-light text-[#1E2D2A] leading-[1.1] max-w-sm"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              ¿En qué puedo <em className="text-[#7B9E87] not-italic">acompañarte</em>?
            </h2>
            <p className="text-[#6B7B70] max-w-xs text-sm leading-relaxed">
              Todos los servicios son 100% virtuales, desde donde estés, con la privacidad que necesitás.
            </p>
          </div>
        </motion.div>

        {/* Magazine grid: 1 large + 2 stacked */}
        <motion.div
          className="grid md:grid-cols-2 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Large card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -6, boxShadow: "0 20px 48px rgba(74,118,96,0.10)" }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="bg-[#2C3E35] text-white rounded-3xl p-8 flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <div className="flex items-start justify-between mb-6">
                <motion.div
                  className="text-[#A8C4B0]"
                  whileHover={{ scale: 1.15, rotate: -6 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  {large.icon}
                </motion.div>
                {large.tag && (
                  <span className="text-xs font-medium bg-[#7B9E87]/30 text-[#A8C4B0] border border-[#7B9E87]/40 px-3 py-1 rounded-full">
                    {large.tag}
                  </span>
                )}
              </div>
              <h3
                className="text-2xl font-light mb-3"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {large.title}
              </h3>
              <p className="text-[#8AA890] text-sm leading-relaxed">{large.description}</p>
            </div>
            <span className="inline-block mt-6 text-xs font-medium text-[#A8C4B0] bg-[#4A7660]/30 px-3 py-1 rounded-full w-fit">
              {large.detail}
            </span>
          </motion.div>

          {/* Small cards stacked */}
          <div className="flex flex-col gap-5">
            {small.map((s) => (
              <motion.div
                key={s.title}
                variants={cardVariants}
                whileHover={{ y: -5, boxShadow: "0 14px 36px rgba(123,158,135,0.10)" }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="bg-[#EFE8DE] rounded-3xl p-7 flex flex-col justify-between border border-[#D4C9BD]"
              >
                <div>
                  <motion.div
                    className="text-[#7B9E87] mb-4 w-fit"
                    whileHover={{ scale: 1.15, rotate: 6 }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  >
                    {s.icon}
                  </motion.div>
                  <h3
                    className="text-xl font-light text-[#1E2D2A] mb-2"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-[#6B7B70] text-sm leading-relaxed">{s.description}</p>
                </div>
                <span className="inline-block mt-5 text-xs font-medium text-[#4A7660] bg-[#A8C4B0]/30 px-3 py-1 rounded-full w-fit">
                  {s.detail}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-xs text-[#A8C4B0] mt-8"
        >
          Todas las sesiones son 100% virtuales · [Ciudad], Argentina
        </motion.p>
      </div>
    </section>
  );
}
