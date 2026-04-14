export default function Footer() {
  return (
    <footer className="bg-[#2C3E35] py-14 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Top: logo + nav */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          <div>
            <p
              className="text-[#FAF7F2] text-xl font-light mb-1"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Nombre y Apellido
            </p>
            <p className="text-[#8AA890] text-sm">Psicóloga · MP XXXXX</p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-8 gap-y-2">
              {["Sobre mí", "Enfoque", "Servicios", "Contacto"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(" ", "-").replace("é", "e").replace("í", "i")}`}
                    className="text-[#8AA890] hover:text-[#A8C4B0] text-sm transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#contacto"
            className="text-sm font-medium border border-[#7B9E87]/60 text-[#A8C4B0] hover:bg-[#7B9E87] hover:text-white hover:border-[#7B9E87] px-6 py-2 rounded-full transition-all duration-200"
          >
            Reservar sesión
          </a>
        </div>

        {/* Divider */}
        <div className="border-t border-[#4A7660]/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#5A7060] text-xs">
            © {new Date().getFullYear()} Nombre y Apellido. Todos los derechos reservados.
          </p>
          <p className="text-[#5A7060] text-xs">
            Atención virtual · [Ciudad], Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}
