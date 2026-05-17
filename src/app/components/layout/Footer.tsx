'use client';
// src/components/layout/Footer.tsx

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface SocialIcon {
  name: string;
  icon: string;
  href: string;
  ariaLabel: string;
}

// ─── Datos ────────────────────────────────────────────────────────────────────

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Navegación",
    links: [
      { label: "Inicio",       href: "/" },
      { label: "El Colegio",   href: "/colegio" },
      { label: "Vida Escolar", href: "/vida-escolar" },
      { label: "Comunidad",    href: "/comunidad" },
      { label: "Información",  href: "/informacion" },
      { label: "Contacto",     href: "/contacto" },
    ],
  },
  {
    title: "Accesos",
    links: [
      { label: "Admisión 2027",      href: "/admision" },
      { label: "InfoAlumnos",        href: "/infoalumnos" },
      { label: "Pago WebPay",        href: "/webpay" },
      { label: "Calendario familia", href: "/calendario" },
      { label: "Uniforma",           href: "/uniforma" },
    ],
  },
];

const SOCIAL_ICONS: SocialIcon[] = [
  {
    name: "Instagram",
    icon: "ti-brand-instagram",
    href: "https://www.instagram.com/colegiosla/",
    ariaLabel: "Instagram",
  },
  {
    name: "Facebook",
    icon: "ti-brand-facebook",
    href: "https://www.facebook.com/colegiosanluisdealba.cl/",
    ariaLabel: "Facebook",
  },
  {
    name: "YouTube",
    icon: "ti-brand-youtube",
    href: "#",
    ariaLabel: "YouTube",
  },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacidad", href: "/privacidad" },
  { label: "Términos",   href: "/terminos" },
  { label: "Créditos",   href: "/creditos" },
];

// ─── Componente ───────────────────────────────────────────────────────────────

export default function Footer(): React.JSX.Element {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative pt-14 pb-6 px-4" style={{ background: "#0d1f0e", color: "rgba(255,255,255,0.7)" }}>

      {/* Franja tricolor superior */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ background: "linear-gradient(90deg, #3A9E5F 0%, #F5B800 50%, #1A5FA8 100%)" }}
      />

      <div className="max-w-6xl mx-auto">

        {/* Grid principal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Columna logo + tagline + redes */}
          <div>
            <img
              src="https://www.colegiosanluisdealba.cl/wp-content/uploads/2026/02/Logo-SLA-30-anos-02-1024x701.png"
              alt="Colegio San Luis de Alba"
              className="h-14 mb-4"
              style={{ filter: "brightness(0) invert(1) opacity(0.95)" }}
            />
            <p
              className="text-sm leading-relaxed mb-5 max-w-xs"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              Colegio católico en Valdivia, formando estudiantes íntegros con sello salesiano hace más de 30 años.
            </p>
            <div className="flex gap-2">
              {SOCIAL_ICONS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-150"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "0.5px solid rgba(255,255,255,0.12)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(58,158,95,0.25)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.06)")}
                >
                  <i
                    className={`ti ${social.icon} text-base`}
                    style={{ color: "rgba(255,255,255,0.85)" }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Columnas de links */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p
                className="text-xs font-extrabold tracking-widest uppercase text-white mb-4"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {column.title}
              </p>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm transition-colors duration-150 hover:text-[#6ED99A]"
                      style={{ color: "rgba(255,255,255,0.6)" }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-5 flex flex-wrap items-center justify-between gap-3 text-xs"
          style={{ borderTop: "0.5px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.4)" }}
        >
          <span>© {currentYear} Colegio San Luis de Alba · Todos los derechos reservados</span>
          <div className="flex gap-4">
            {LEGAL_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-150 hover:text-white/70"
                style={{ color: "inherit" }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}