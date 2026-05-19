export default function NotFound() {
  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center px-4 text-center"
      style={{ background: "#050c07" }}
    >
      {/* Luces ambientales */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#3A9E5F]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-md">
        {/* Logo */}
        <img
          src="https://www.colegiosanluisdealba.cl/wp-content/uploads/2026/02/Logo-SLA-30-anos-02-1024x701.png"
          alt="Colegio San Luis de Alba"
          className="h-16 mx-auto mb-10"
          style={{ filter: "brightness(0) invert(1) opacity(0.9)" }}
        />

        {/* Código */}
        <p
          className="text-7xl font-black mb-4"
          style={{ color: "#3A9E5F", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          404
        </p>

        <h1
          className="text-2xl font-bold text-white mb-3"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Página no encontrada
        </h1>
        <p className="text-sm mb-10" style={{ color: "rgba(255,255,255,0.5)" }}>
          La página que buscas no existe o fue movida.
        </p>

        {/* Divisor tricolor */}
        <div className="flex gap-1 justify-center mb-10">
          <span className="h-1 w-8 rounded-full" style={{ background: "#3A9E5F" }} />
          <span className="h-1 w-4 rounded-full" style={{ background: "#F5B800" }} />
          <span className="h-1 w-3 rounded-full" style={{ background: "#1A5FA8" }} />
        </div>

        <a
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold transition-all duration-200 hover:scale-105 active:scale-95"
          style={{ background: "#3A9E5F", color: "#fff" }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver al inicio
        </a>
      </div>
    </main>
  );
}
