// src/components/sections/PilarsSection.tsx

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface Pilar {
  id: number;
  tag: string;
  title: string;         // puede incluir \n para salto de línea
  description: string;
  image: string;         // ruta en /public/images/ o URL externa
  imageAlt: string;
  icon: string;          // clase Tabler icon, ej: "ti-users"
  borderGrad: string;    // gradiente CSS para el borde decorativo
  hoverOverlay: string;  // color del overlay al hacer hover
  tagStyle: {
    background: string;
    border: string;
    color: string;
  };
}

// ─── Datos ───────────────────────────────────────────────────────────────────
// Reemplaza `image` por la ruta real de las fotos del colegio en /public/images/

const PILARS: Pilar[] = [
  {
    id: 1,
    tag: "Convivencia",
    title: "Convivencia\nEscolar",
    description:
      "Promovemos un ambiente inclusivo y respetuoso, donde cada estudiante aprende a desarrollarse en comunidad, valorando la diversidad y fomentando el diálogo como base de una sana convivencia.",
    image: "/images/pilares/convivencia.jpg",
    imageAlt: "Estudiantes conviviendo en el colegio",
    icon: "ti-users",
    borderGrad: "linear-gradient(135deg, #3A9E5F, #F5B800, #3A9E5F)",
    hoverOverlay: "linear-gradient(180deg, rgba(15,80,35,0.55) 0%, rgba(10,50,20,0.88) 100%)",
    tagStyle: {
      background: "rgba(58,158,95,0.25)",
      border: "1px solid rgba(58,158,95,0.5)",
      color: "#a8efc4",
    },
  },
  {
    id: 2,
    tag: "Formación",
    title: "Formación\nIntegral",
    description:
      "Entregamos una educación de calidad que impulsa el pensamiento crítico, la creatividad y el compromiso con el aprendizaje, preparando a nuestros estudiantes para enfrentar con éxito los desafíos del futuro.",
    image: "/images/pilares/formacion-integral.jpg",
    imageAlt: "Estudiantes en clases",
    icon: "ti-school",
    borderGrad: "linear-gradient(135deg, #1A5FA8, #3A9E5F, #F5B800)",
    hoverOverlay: "linear-gradient(180deg, rgba(15,40,90,0.55) 0%, rgba(10,25,65,0.88) 100%)",
    tagStyle: {
      background: "rgba(26,95,168,0.25)",
      border: "1px solid rgba(26,95,168,0.5)",
      color: "#a8c8f0",
    },
  },
  {
    id: 3,
    tag: "Católico",
    title: "Formación\nCatólica",
    description:
      "Como colegio católico, acompañamos la formación espiritual de nuestros estudiantes, transmitiendo los valores del Evangelio y fortaleciendo la fe como parte fundamental de su crecimiento personal e integral.",
    image: "/images/pilares/formacion-catolica.jpg",
    imageAlt: "Actividad de formación espiritual",
    icon: "ti-heart",
    borderGrad: "linear-gradient(135deg, #F5B800, #1A5FA8, #F5B800)",
    hoverOverlay: "linear-gradient(180deg, rgba(80,55,5,0.55) 0%, rgba(50,35,5,0.88) 100%)",
    tagStyle: {
      background: "rgba(245,184,0,0.2)",
      border: "1px solid rgba(245,184,0,0.45)",
      color: "#fde68a",
    },
  },
];

// ─── Subcomponente PilarCard ──────────────────────────────────────────────────

function PilarCard({ pilar }: { pilar: Pilar }): React.JSX.Element {
  return (
    <div
      className="relative overflow-hidden group cursor-pointer"
      style={{
        height: "400px",
        borderRadius: "18px",
        // Borde decorativo institucional con CSS mask trick via inline style
      }}
    >
      {/* Borde degradado institucional */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-[3]"
        style={{
          borderRadius: "18px",
          padding: "3px",
          background: pilar.borderGrad,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Foto de fondo */}
      <img
        src={pilar.image}
        alt={pilar.imageAlt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
        loading="lazy"
      />

      {/* Overlay base — degradé desde abajo, siempre visible */}
      <div
        className="absolute inset-0 z-[1] transition-opacity duration-400"
        style={{ background: "linear-gradient(180deg, rgba(10,30,10,0.15) 0%, rgba(10,30,10,0.72) 100%)" }}
      />

      {/* Overlay hover — cubre más para legibilidad del texto */}
      <div
        className="absolute inset-0 z-[1] opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ background: pilar.hoverOverlay }}
      />

      {/* Tag superior derecho */}
      <span
        className="absolute top-4 right-4 z-[2] text-[10px] font-bold tracking-wide uppercase px-3 py-1 rounded-full"
        style={pilar.tagStyle}
      >
        {pilar.tag}
      </span>

      {/* Ícono + título — se desplazan hacia arriba al hover */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[2] p-5 transition-transform duration-400 group-hover:-translate-y-[90px]"
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
          style={{
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(4px)",
            border: "1px solid rgba(255,255,255,0.25)",
          }}
        >
          <i className={`ti ${pilar.icon} text-white text-2xl`} aria-hidden="true" />
        </div>
        <h3
          className="text-white font-extrabold text-xl leading-snug"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", textShadow: "0 1px 6px rgba(0,0,0,0.4)" }}
        >
          {pilar.title.split("\n").map((line, i) => (
            <span key={i} className="block">{line}</span>
          ))}
        </h3>
      </div>

      {/* Texto descriptivo — aparece en hover */}
      <div
        className="absolute bottom-0 left-0 right-0 z-[2] px-5 pb-6 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 delay-[50ms]"
      >
        <p className="text-sm leading-relaxed font-medium" style={{ color: "rgba(255,255,255,0.92)" }}>
          {pilar.description}
        </p>
      </div>
    </div>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────

interface PilarsSectionProps {
  pilars?: Pilar[];
}

export default function PilarsSection({ pilars = PILARS }: PilarsSectionProps): React.JSX.Element {
  return (
    <section className="py-20 px-4" style={{ background: "#F4F6F4" }}>
      <div className="max-w-6xl mx-auto">

        {/* Cabecera */}
        <div className="mb-12">
          <p className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: "#3A9E5F" }}>
            Nuestro sello
          </p>
          <h2
            className="text-3xl sm:text-4xl font-extrabold leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#1a2e1a" }}
          >
            Pilares del colegio
          </h2>
          <div className="flex gap-1 mt-3">
            <span className="h-1 w-8 rounded-full" style={{ background: "#3A9E5F" }} />
            <span className="h-1 w-4 rounded-full" style={{ background: "#F5B800" }} />
            <span className="h-1 w-3 rounded-full" style={{ background: "#1A5FA8" }} />
          </div>
        </div>

        {/* Grid de cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pilars.map((pilar) => (
            <PilarCard key={pilar.id} pilar={pilar} />
          ))}
        </div>

      </div>
    </section>
  );
}