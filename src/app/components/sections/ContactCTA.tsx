// src/components/sections/ContactCTA.tsx

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface ContactItem {
  icon: string;       // clase Tabler, ej: "ti-map-pin"
  label: string;
  value: string;      // puede incluir \n para salto
  meta: string;
  href: string;
}

interface SocialLink {
  name: string;
  icon: string;
  href: string;
  bg: string;         // gradiente o color de fondo del botón
  ariaLabel: string;
}

// ─── Datos reales del colegio ─────────────────────────────────────────────────

const CONTACT_ITEMS: ContactItem[] = [
  {
    icon: "ti-map-pin",
    label: "Dirección",
    value: "Torobayo S/N\nValdivia, Los Ríos",
    meta: "Ver en mapa →",
    href: "https://www.google.com/maps/search/Colegio+San+Luis+de+Alba+Torobayo+Valdivia",
  },
  {
    icon: "ti-phone",
    label: "Teléfono",
    value: "(63) 220 4405",
    meta: "Lun a Vie · 08:00 – 17:00",
    href: "tel:+56632204405",
  },
  {
    icon: "ti-mail",
    label: "Email",
    value: "secretaria\n@colegiosla.cl",
    meta: "Respuesta en 24h hábiles",
    href: "mailto:secretaria@colegiosla.cl",
  },
];

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    icon: "ti-brand-instagram",
    href: "https://www.instagram.com/colegiosla/",
    bg: "linear-gradient(135deg, #833AB4 0%, #FD1D1D 50%, #FCAF45 100%)",
    ariaLabel: "Síguenos en Instagram",
  },
  {
    name: "Facebook",
    icon: "ti-brand-facebook",
    href: "https://www.facebook.com/colegiosanluisdealba.cl/",
    bg: "#1877F2",
    ariaLabel: "Síguenos en Facebook",
  },
];

// ─── Componente ───────────────────────────────────────────────────────────────

export default function ContactCTA(): React.JSX.Element {
  return (
    <section className="py-20 px-4" style={{ background: "#F4F6F4" }}>
      <div className="max-w-6xl mx-auto">

        {/* Cabecera */}
        <div className="mb-9">
          <p className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: "#3A9E5F" }}>
            Contáctanos
          </p>
          <h2
            className="text-3xl sm:text-4xl font-extrabold leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#1a2e1a" }}
          >
            Conversemos
          </h2>
          <p className="text-sm mt-2 max-w-xl leading-relaxed" style={{ color: "#6B7280" }}>
            Estamos disponibles para resolver cualquier consulta sobre admisión, vida escolar o nuestra comunidad.
          </p>
          <div className="flex gap-1 mt-3.5">
            <span className="h-1 w-8 rounded-full" style={{ background: "#3A9E5F" }} />
            <span className="h-1 w-4 rounded-full" style={{ background: "#F5B800" }} />
            <span className="h-1 w-3 rounded-full" style={{ background: "#1A5FA8" }} />
          </div>
        </div>

        {/* Grid de contacto */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
          {CONTACT_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.icon === "ti-map-pin" ? "_blank" : undefined}
              rel={item.icon === "ti-map-pin" ? "noopener noreferrer" : undefined}
              className="bg-white rounded-2xl p-5 flex flex-col gap-2.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              style={{ border: "0.5px solid #E5EFE6" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "#e1f5e8" }}
              >
                <i className={`ti ${item.icon} text-lg`} style={{ color: "#3A9E5F" }} aria-hidden="true" />
              </div>
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#6B7280" }}>
                {item.label}
              </span>
              <span className="text-sm font-bold leading-snug" style={{ color: "#1a2e1a" }}>
                {item.value.split("\n").map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </span>
              <span className="text-xs font-medium mt-1" style={{ color: "#9CA3AF" }}>
                {item.meta}
              </span>
            </a>
          ))}
        </div>

        {/* Redes sociales */}
        <div
          className="bg-white rounded-2xl px-6 py-4 flex items-center justify-between gap-4 flex-wrap"
          style={{ border: "0.5px solid #E5EFE6" }}
        >
          <span
            className="text-sm font-extrabold"
            style={{ color: "#1a2e1a", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Síguenos en redes sociales
          </span>
          <div className="flex gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-150 hover:scale-110"
                style={{ background: social.bg }}
              >
                <i className={`ti ${social.icon} text-white text-lg`} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}