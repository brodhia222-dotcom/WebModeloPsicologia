"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useState } from "react";

const fieldVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay: 0.15 + i * 0.1, ease: "easeOut" },
  }),
};

export default function Contacto() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1200);
  }

  return (
    <section id="contacto" className="bg-[#FAF7F2] py-28 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">

        {/* Split layout */}
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Left: copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#7B9E87] uppercase mb-4"
            >
              <span className="w-6 h-px bg-[#7B9E87]" />
              Contacto
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
              className="text-4xl md:text-5xl font-light text-[#1E2D2A] mb-6 leading-[1.1]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              ¿Querés dar<br />
              el primer <em className="text-[#7B9E87] not-italic">paso</em>?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-[#6B7B70] leading-relaxed mb-8 text-base"
            >
              Completá el formulario y te respondo en menos de 24 horas
              para coordinar tu primera consulta.
            </motion.p>

            {/* Info items */}
            {[
              { icon: "📍", label: "[Ciudad], Argentina" },
              { icon: "🌐", label: "Atención 100% virtual" },
              { icon: "🕐", label: "Lunes a viernes" },
            ].map(({ icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                className="flex items-center gap-3 mb-3"
              >
                <span className="text-base">{icon}</span>
                <span className="text-sm text-[#6B7B70]">{label}</span>
              </motion.div>
            ))}

            {/* Decorative botanical */}
            <motion.div
              className="mt-12 opacity-20"
              animate={{ rotate: [0, 3, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                <path d="M60 20 C40 20 20 38 20 60 C20 80 38 98 60 100 C82 98 100 80 100 60 C100 38 80 20 60 20Z" fill="#7B9E87" />
                <path d="M60 30 C48 30 35 42 35 60 C35 74 46 84 60 86" stroke="#4A7660" strokeWidth="1" fill="none" />
                <line x1="60" y1="100" x2="60" y2="115" stroke="#7B9E87" strokeWidth="2" strokeLinecap="round" />
                <path d="M44 52 C44 52 52 44 60 52" stroke="#4A7660" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <path d="M60 52 C60 52 68 44 76 52" stroke="#4A7660" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
            </motion.div>
          </div>

          {/* Right: form */}
          <div>
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-4"
                >
                  {[
                    { label: "Tu nombre", type: "text", placeholder: "Nombre y Apellido", i: 0 },
                    { label: "Tu email", type: "email", placeholder: "ejemplo@email.com", i: 1 },
                  ].map(({ label, type, placeholder, i }) => (
                    <motion.div
                      key={label}
                      custom={i}
                      variants={fieldVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.1 }}
                    >
                      <label className="block text-xs font-medium tracking-wider text-[#6B7B70] uppercase mb-1.5">
                        {label}
                      </label>
                      <motion.input
                        type={type}
                        placeholder={placeholder}
                        required
                        whileFocus={{ borderColor: "#7B9E87", boxShadow: "0 0 0 3px rgba(123,158,135,0.12)" }}
                        transition={{ duration: 0.2 }}
                        className="w-full bg-white border border-[#D4C9BD] text-[#1E2D2A] placeholder-[#C4B9AE] rounded-2xl px-4 py-3 text-sm outline-none transition-colors duration-200"
                      />
                    </motion.div>
                  ))}

                  <motion.div
                    custom={2}
                    variants={fieldVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                  >
                    <label className="block text-xs font-medium tracking-wider text-[#6B7B70] uppercase mb-1.5">
                      ¿Qué te trae?
                    </label>
                    <motion.textarea
                      placeholder="Contame brevemente..."
                      rows={4}
                      whileFocus={{ borderColor: "#7B9E87", boxShadow: "0 0 0 3px rgba(123,158,135,0.12)" }}
                      transition={{ duration: 0.2 }}
                      className="w-full bg-white border border-[#D4C9BD] text-[#1E2D2A] placeholder-[#C4B9AE] rounded-2xl px-4 py-3 text-sm outline-none resize-none transition-colors duration-200"
                    />
                  </motion.div>

                  <motion.div
                    custom={3}
                    variants={fieldVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                  >
                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: 1.02, backgroundColor: "#4A7660" }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="w-full bg-[#7B9E87] text-white font-medium py-3.5 rounded-full text-sm disabled:opacity-60 cursor-pointer"
                    >
                      {loading ? (
                        <motion.span
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 0.8, repeat: Infinity }}
                        >
                          Enviando...
                        </motion.span>
                      ) : "Enviar mensaje"}
                    </motion.button>
                  </motion.div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="text-center py-14 px-8 bg-[#EFE8DE] border border-[#D4C9BD] rounded-3xl"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 18, delay: 0.15 }}
                    className="w-14 h-14 rounded-full bg-[#7B9E87]/20 border border-[#7B9E87]/40 flex items-center justify-center mx-auto mb-5"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7B9E87" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </motion.div>
                  <h3 className="text-2xl font-light text-[#1E2D2A] mb-3" style={{ fontFamily: "var(--font-serif)" }}>
                    ¡Mensaje enviado!
                  </h3>
                  <p className="text-[#6B7B70] text-sm leading-relaxed">
                    Gracias por escribir. Te respondo a la brevedad para coordinar tu primera consulta.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
