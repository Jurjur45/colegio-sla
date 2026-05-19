// src/components/sections/HeroVideo.tsx

interface HeroVideoProps {
  videoSrc?: string;
  posterSrc?: string;
}

export default function HeroVideo({ videoSrc, posterSrc }: HeroVideoProps): React.JSX.Element {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">

      {/* Video de fondo */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />

      {/* Overlay degradado */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(15,61,115,0.72) 0%, rgba(10,35,70,0.55) 60%, rgba(58,158,95,0.35) 100%)",
        }}
      />

      {/* Barra de acento izquierda */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1.5"
        style={{ background: "linear-gradient(180deg, #F5B800 0%, #3A9E5F 100%)" }}
      />

      {/* Contenido */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">

        {/* Eyebrow */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
          style={{ background: "rgba(245,184,0,0.2)", border: "1px solid rgba(245,184,0,0.4)" }}
        >
          <span style={{ color: "#F5B800" }}>★</span>
          <span style={{ color: "#F5B800" }}>30 años formando personas</span>
        </div>

        {/* Título */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", textShadow: "0 2px 20px rgba(0,0,0,0.3)" }}
        >
          Colegio San Luis
          <span className="block" style={{ color: "#F5B800" }}>
            de Alba
          </span>
        </h1>

        {/* Bajada */}
        <p
          className="text-lg sm:text-xl md:text-2xl font-light max-w-2xl mx-auto mb-10 opacity-90"
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.4)" }}
        >
          Educación de calidad con sello salesiano en Valdivia
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contacto"
            className="px-8 py-4 rounded-xl text-base font-bold transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
            style={{ background: "#F5B800", color: "#0F1923" }}
          >
            Admisión 2027
          </a>
          <a
            href="#colegio"
            className="px-8 py-4 rounded-xl text-base font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ background: "rgba(255,255,255,0.12)", border: "1.5px solid rgba(255,255,255,0.6)", color: "#fff" }}
          >
            Conoce el colegio
          </a>
        </div>
      </div>

      {/* Indicador scroll */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs tracking-widest uppercase">Descubre más</span>
        <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}