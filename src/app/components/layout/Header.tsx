'use client';
// src/components/layout/Header.tsx
import { useState, useEffect } from "react";

interface NavLink {
  label: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { label: "Inicio",       href: "#inicio" },
  { label: "El Colegio",   href: "#colegio" },
  { label: "Vida Escolar", href: "#calendario" },
  { label: "Comunidad",    href: "#comunidad" },
  { label: "Información",  href: "#contacto" },
  { label: "Contacto",     href: "#contacto" },
];

export default function Header(): React.JSX.Element {
  const [scrolled, setScrolled]   = useState<boolean>(false);
  const [menuOpen, setMenuOpen]   = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/10 backdrop-blur-sm"
      }`}
    >
      {/* Barra tricolor institucional */}
      <div
        className="h-1 w-full"
        style={{ background: "linear-gradient(90deg, #1A5FA8 0%, #3A9E5F 50%, #F5B800 100%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <a href="#inicio" className="flex-shrink-0">
            <img
              src="https://www.colegiosanluisdealba.cl/wp-content/uploads/2026/02/Logo-SLA-30-anos-02-1024x701.png"
              alt="Colegio San Luis de Alba"
              className="h-12 md:h-14 w-auto object-contain"
            />
          </a>

          {/* Nav escritorio */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  scrolled
                    ? "text-gray-700 hover:text-[#1A5FA8] hover:bg-blue-50"
                    : "text-white hover:text-[#F5B800] hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTAs escritorio */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contacto"
              className={`px-3 py-2 rounded-lg text-sm font-medium border transition-colors duration-200 ${
                scrolled
                  ? "border-[#3A9E5F] text-[#3A9E5F] hover:bg-green-50"
                  : "border-white/70 text-white hover:bg-white/10"
              }`}
            >
              InfoAlumnos
            </a>
            <a
              href="#contacto"
              className="px-4 py-2 rounded-lg text-sm font-bold text-white transition-all duration-200 hover:scale-105 active:scale-95"
              style={{ background: "#1A5FA8" }}
            >
              Admisión 2027
            </a>
          </div>

          {/* Hamburguesa móvil */}
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
            }`}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-[#1A5FA8] hover:bg-blue-50 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="#contacto"
                className="block px-3 py-2 rounded-lg text-sm font-medium text-center border border-[#3A9E5F] text-[#3A9E5F]"
                onClick={() => setMenuOpen(false)}
              >
                InfoAlumnos
              </a>
              <a
                href="#contacto"
                className="block px-3 py-2 rounded-lg text-sm font-bold text-center text-white"
                style={{ background: "#1A5FA8" }}
                onClick={() => setMenuOpen(false)}
              >
                Admisión 2027
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
