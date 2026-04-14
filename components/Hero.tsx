"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const headline = ["Un espacio", "para", "encontrarte."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative min-h-screen bg-[#FAF7F2] overflow-hidden flex items-center pt-20"
    >
      {/* Subtle dot texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #4A7660 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden="true"
      />

      {/* Organic background shape */}
      <motion.div
        className="absolute right-0 top-0 pointer-events-none"
        style={{ y: imgY }}
        aria-hidden="true"
      >
        <svg width="700" height="700" viewBox="0 0 700 700" fill="none" className="opacity-20">
          <path
            d="M600 100 C650 180 700 300 680 430 C660 560 550 640 420 660 C290 680 150 620 80 500 C10 380 30 210 120 130 C210 50 380 -10 490 20 C560 40 600 100 600 100Z"
            fill="#7B9E87"
          />
        </svg>
      </motion.div>

      {/* Floating botanical elements */}
      <motion.div
        className="absolute left-[5%] top-[20%] pointer-events-none opacity-25"
        animate={{ y: [0, -12, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      >
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <path d="M40 10 C30 10 15 20 15 40 C15 55 25 65 40 68 C55 65 65 55 65 40 C65 20 50 10 40 10Z" fill="#A8C4B0" />
          <line x1="40" y1="68" x2="40" y2="78" stroke="#7B9E87" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M28 35 C28 35 34 30 40 35" stroke="#4A7660" strokeWidth="1" fill="none" strokeLinecap="round" />
          <path d="M40 35 C40 35 46 30 52 35" stroke="#4A7660" strokeWidth="1" fill="none" strokeLinecap="round" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute right-[8%] bottom-[25%] pointer-events-none opacity-20"
        animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        aria-hidden="true"
      >
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="20" r="12" fill="#C4714A" />
          <circle cx="20" cy="40" r="9" fill="#C4714A" opacity="0.6" />
          <circle cx="42" cy="42" r="7" fill="#C4714A" opacity="0.4" />
        </svg>
      </motion.div>

      {/* Layout — asymmetric split */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">

        {/* Left: text */}
        <motion.div style={{ y: textY, opacity: fade }}>
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex items-center gap-2 mb-8"
          >
            <span className="w-8 h-px bg-[#7B9E87]" />
            <span className="text-xs font-medium tracking-[0.2em] text-[#7B9E87] uppercase">
              MP XXXXX · Psicóloga
            </span>
          </motion.div>

          {/* Headline — lines fade+blur up */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-light leading-[1.05] mb-6 text-[#1E2D2A]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {headline.map((line, i) => (
              <motion.span
                key={i}
                className="block"
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: "easeOut" }}
              >
                {i === 1 ? (
                  <>
                    {line}{" "}
                    <em className="text-[#7B9E87] not-italic"
                    >vos</em>
                  </>
                ) : line}
              </motion.span>
            ))}
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease: "easeOut" }}
            className="text-[#6B7B70] text-base md:text-lg leading-relaxed mb-10 max-w-sm"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            Psicóloga · [Universidad] · Orientación [Enfoque] · Atención virtual para adultos y jóvenes.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.03, backgroundColor: "#4A7660" }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="bg-[#7B9E87] text-white font-medium px-8 py-3.5 rounded-full text-sm cursor-pointer text-center"
            >
              Quiero empezar
            </motion.a>
            <motion.a
              href="#sobre-mi"
              whileHover={{ scale: 1.03, color: "#1E2D2A", borderColor: "#4A7660" }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="border border-[#A8C4B0] text-[#4A7660] font-medium px-8 py-3.5 rounded-full text-sm cursor-pointer text-center"
            >
              Conocé mi historia
            </motion.a>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="mt-14 flex items-center gap-2 text-[#A8C4B0]"
            aria-hidden="true"
          >
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2"
            >
              <div className="w-px h-10 bg-gradient-to-b from-[#A8C4B0] to-transparent" />
              <span className="text-xs tracking-widest uppercase">scroll</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right: photo frame */}
        <motion.div
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative">
            {/* Main organic frame */}
            <div
              className="relative w-72 h-[380px] bg-[#EFE8DE] overflow-hidden flex items-center justify-center"
              style={{
                borderRadius: "60% 40% 55% 45% / 45% 55% 40% 60%",
              }}
            >
              {/* Inner shimmer */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/30 to-white/0"
                style={{ transform: "skewX(-15deg)" }}
                animate={{ x: ["-120%", "200%"] }}
                transition={{ duration: 4, repeat: Infinity, repeatDelay: 6, ease: "easeInOut" }}
                aria-hidden="true"
              />
              {/* Photo placeholder */}
              <div className="flex flex-col items-center gap-3 relative z-10">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#A8C4B0" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="text-sm text-[#A8C4B0] font-medium tracking-wide">Foto</span>
              </div>
            </div>

            {/* Decorative ring */}
            <motion.div
              className="absolute -inset-4 rounded-full border border-[#A8C4B0]/40 pointer-events-none"
              style={{ borderRadius: "55% 45% 50% 50% / 50% 50% 45% 55%" }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            />

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-4 -left-6 bg-white border border-[#D4C9BD] rounded-2xl px-4 py-3 shadow-md"
              initial={{ opacity: 0, y: 16, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 240, damping: 18, delay: 1.0 }}
            >
              <p className="text-xs text-[#6B7B70]">Matrícula</p>
              <p className="text-sm font-semibold text-[#1E2D2A]" style={{ fontFamily: "var(--font-serif)" }}>MP XXXXX</p>
            </motion.div>

            {/* Decorative dot */}
            <motion.div
              className="absolute -top-5 -right-5 w-10 h-10 rounded-full bg-[#C4714A]/20 border border-[#C4714A]/30"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 15, delay: 1.1 }}
              aria-hidden="true"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
