import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          // Previene que el sitio sea incrustado en iframes de otros dominios (anti-clickjacking)
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Previene que el navegador interprete archivos con MIME type incorrecto
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Controla cuánta información de referencia se envía en los headers
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Deshabilita acceso a hardware sensible
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
