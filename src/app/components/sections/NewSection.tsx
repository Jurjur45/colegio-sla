// src/components/sections/NewsSection.tsx

// ─── Tipos ────────────────────────────────────────────────────────────────────

type NewsCategory = "Académico" | "Deportes" | "Comunidad" | "Eventos" | "Institucional";

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;       // ISO 8601: "YYYY-MM-DD"
  image: string;
  category: NewsCategory;
  slug: string;
}

interface CategoryStyle {
  bg: string;
  text: string;
  dot: string;
}

interface NewsSectionProps {
  news?: NewsItem[];  // opcional: si no se pasa usa datos de ejemplo
}

// ─── Estilos por categoría ────────────────────────────────────────────────────

const CATEGORY_STYLES: Record<NewsCategory, CategoryStyle> = {
  "Académico":     { bg: "#E8F1FB", text: "#1A5FA8", dot: "#1A5FA8" },
  "Deportes":      { bg: "#E8F7EE", text: "#2A7A45", dot: "#3A9E5F" },
  "Comunidad":     { bg: "#FFF8E1", text: "#A07800", dot: "#F5B800" },
  "Eventos":       { bg: "#F3E8FF", text: "#6B21A8", dot: "#9333EA" },
  "Institucional": { bg: "#E8F1FB", text: "#1A5FA8", dot: "#1A5FA8" },
};

// ─── Datos de ejemplo (reemplazar por fetch a la API) ─────────────────────────

const SAMPLE_NEWS: NewsItem[] = [
  {
    id: 1,
    title: "Excelentes resultados en la Olimpiada de Matemáticas Regional 2025",
    excerpt:
      "Nuestros estudiantes de 3° y 4° medio obtuvieron el primer lugar en la competencia regional, destacando el trabajo del departamento de matemáticas.",
    date: "2025-05-10",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80",
    category: "Académico",
    slug: "olimpiada-matematicas-2025",
  },
  {
    id: 2,
    title: "Torneo interprovincial de fútbol: San Luis campeón invicto",
    excerpt:
      "El equipo de fútbol masculino de enseñanza media cerró la temporada con 8 victorias consecutivas y se coronó campeón del torneo interprovincial.",
    date: "2025-04-28",
    image: "https://images.unsplash.com/photo-1551958219-acbc595b26a2?w=600&q=80",
    category: "Deportes",
    slug: "campeonato-futbol-2025",
  },
  {
    id: 3,
    title: "Acto de bienvenida 2025: familias y estudiantes celebraron el inicio del año",
    excerpt:
      "Con una emotiva ceremonia en el patio central, dimos la bienvenida a los más de 1.200 estudiantes y sus familias para el año escolar 2025.",
    date: "2025-03-05",
    image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=600&q=80",
    category: "Comunidad",
    slug: "bienvenida-2025",
  },
];

// ─── Helper ───────────────────────────────────────────────────────────────────

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ─── Subcomponente NewsCard ───────────────────────────────────────────────────

interface NewsCardProps {
  item: NewsItem;
}

function NewsCard({ item }: NewsCardProps): React.JSX.Element {
  const style: CategoryStyle = CATEGORY_STYLES[item.category];

  return (
    <article className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100">

      {/* Imagen */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <span
          className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1.5"
          style={{ background: style.bg, color: style.text }}
        >
          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: style.dot }} />
          {item.category}
        </span>
      </div>

      {/* Cuerpo */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <time className="text-xs text-gray-400 font-medium" dateTime={item.date}>
          {formatDate(item.date)}
        </time>

        <h3
          className="text-base font-bold leading-snug text-gray-900 group-hover:text-[#1A5FA8] transition-colors line-clamp-2"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {item.title}
        </h3>

        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">
          {item.excerpt}
        </p>

        <a
          href={`/noticias/${item.slug}`}
          className="self-start mt-1 inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200"
          style={{ color: "#1A5FA8" }}
          aria-label={`Leer noticia: ${item.title}`}
        >
          Leer más
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </article>
  );
}

// ─── Componente principal ─────────────────────────────────────────────────────

export default function NewsSection({ news = SAMPLE_NEWS }: NewsSectionProps): React.JSX.Element {
  return (
    <section className="py-20 px-4" style={{ background: "#F8F9FA" }}>
      <div className="max-w-6xl mx-auto">

        {/* Cabecera */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: "#3A9E5F" }}>
              Últimas noticias
            </p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Novedades del colegio
            </h2>
            {/* Línea tricolor */}
            <div className="flex gap-1 mt-3">
              <span className="h-1 w-8 rounded-full" style={{ background: "#1A5FA8" }} />
              <span className="h-1 w-4 rounded-full" style={{ background: "#3A9E5F" }} />
              <span className="h-1 w-3 rounded-full" style={{ background: "#F5B800" }} />
            </div>
          </div>

          <a
            href="/noticias"
            className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-xl border transition-all duration-200 hover:scale-105 active:scale-95 self-start sm:self-auto"
            style={{ border: "1.5px solid #1A5FA8", color: "#1A5FA8" }}
          >
            Ver todas
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

      </div>
    </section>
  );
}