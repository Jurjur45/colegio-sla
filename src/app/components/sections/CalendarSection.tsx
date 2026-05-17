'use client';
// src/components/sections/CalendarSection.tsx
import { useState, useMemo } from "react";

// ─── Tipos ────────────────────────────────────────────────────────────────────

type EventCategory = "Académico" | "Deportes" | "Comunidad" | "Feriado" | "Institucional";

interface SchoolEvent {
  id: number;
  title: string;
  date: string;        // ISO 8601: "YYYY-MM-DD"
  category: EventCategory;
  description?: string;
}

interface CategoryStyle {
  dot: string;
  bg: string;
  text: string;
}

// ─── Estilos por categoría ────────────────────────────────────────────────────

const CATEGORY_STYLES: Record<EventCategory, CategoryStyle> = {
  "Académico":     { dot: "#1A5FA8", bg: "#E8F1FB", text: "#1A5FA8" },
  "Deportes":      { dot: "#3A9E5F", bg: "#e1f5e8", text: "#2A7A45" },
  "Comunidad":     { dot: "#F5B800", bg: "#FFF8E1", text: "#A07800" },
  "Feriado":       { dot: "#E53E3E", bg: "#FEE2E2", text: "#9B1C1C" },
  "Institucional": { dot: "#3A9E5F", bg: "#e1f5e8", text: "#2A7A45" },
};

// ─── Datos de ejemplo ─────────────────────────────────────────────────────────

const SAMPLE_EVENTS: SchoolEvent[] = [
  { id: 1,  title: "Prueba de diagnóstico 5° a 8° básico",    date: "2025-05-19", category: "Académico",     description: "Evaluación diagnóstica de inicio de semestre" },
  { id: 2,  title: "Torneo de básquetbol interescolar",        date: "2025-05-21", category: "Deportes",      description: "Sede: Gimnasio Municipal de Valdivia" },
  { id: 3,  title: "Reunión de apoderados 1° y 2° básico",    date: "2025-05-22", category: "Comunidad",     description: "19:00 hrs — Sala de eventos, 2° piso" },
  { id: 4,  title: "Acto por el Día de la Marina",             date: "2025-05-26", category: "Institucional", description: "Jornada de 08:30 a 12:00 hrs" },
  { id: 5,  title: "Feriado nacional — Día de las Glorias Navales", date: "2025-05-21", category: "Feriado" },
  { id: 6,  title: "Entrega de notas parciales 1° semestre",   date: "2025-05-28", category: "Académico",     description: "A través de InfoAlumnos a partir de las 18:00 hrs" },
  { id: 7,  title: "Taller de orientación vocacional 4° medio", date: "2025-05-29", category: "Académico",    description: "13:00 hrs — Sala multiuso" },
  { id: 8,  title: "Olimpiada matemáticas interna",             date: "2025-05-30", category: "Académico",     description: "Participan 3° y 4° medio" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number): number {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1; // Lunes = 0
}

function formatShortDate(dateStr: string): string {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("es-CL", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

// ─── Componente CalendarSection ───────────────────────────────────────────────

interface CalendarSectionProps {
  events?: SchoolEvent[];
}

export default function CalendarSection({ events = SAMPLE_EVENTS }: CalendarSectionProps): React.JSX.Element {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [currentYear, setCurrentYear]   = useState<number>(today.getFullYear());
  const [selectedDay, setSelectedDay]   = useState<number | null>(today.getDate());

  const WEEK_DAYS = ["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"];
  const MONTHS_ES = [
    "Enero","Febrero","Marzo","Abril","Mayo","Junio",
    "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre",
  ];

  const daysInMonth   = getDaysInMonth(currentYear, currentMonth);
  const firstWeekDay  = getFirstDayOfWeek(currentYear, currentMonth);

  // Mapa día -> eventos del mes actual
  const eventsByDay = useMemo<Record<number, SchoolEvent[]>>(() => {
    const map: Record<number, SchoolEvent[]> = {};
    events.forEach((ev) => {
      const d = new Date(ev.date + "T00:00:00");
      if (d.getFullYear() === currentYear && d.getMonth() === currentMonth) {
        const day = d.getDate();
        if (!map[day]) map[day] = [];
        map[day].push(ev);
      }
    });
    return map;
  }, [events, currentMonth, currentYear]);

  // Eventos para el día seleccionado o próximos del mes
  const selectedEvents: SchoolEvent[] = useMemo(() => {
    if (selectedDay !== null && eventsByDay[selectedDay]) {
      return eventsByDay[selectedDay];
    }
    // Si no hay selección, muestra todos del mes ordenados por fecha
    return events
      .filter((ev) => {
        const d = new Date(ev.date + "T00:00:00");
        return d.getFullYear() === currentYear && d.getMonth() === currentMonth;
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [selectedDay, eventsByDay, events, currentMonth, currentYear]);

  function prevMonth(): void {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear((y) => y - 1); }
    else setCurrentMonth((m) => m - 1);
    setSelectedDay(null);
  }

  function nextMonth(): void {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear((y) => y + 1); }
    else setCurrentMonth((m) => m + 1);
    setSelectedDay(null);
  }

  const calendarCells = Array.from({ length: firstWeekDay + daysInMonth }, (_, i) =>
    i < firstWeekDay ? null : i - firstWeekDay + 1
  );

  return (
    <section
      className="py-20 px-4 relative overflow-hidden"
      style={{
        backgroundImage: "url('/images/colegio-fachada.jpg')", // reemplaza con foto real del colegio
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay claro sobre la imagen */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(245,247,245,0.91)" }}
      />
      {/* Franja verde lateral */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1.5"
        style={{ background: "linear-gradient(180deg, #3A9E5F, #1a7a45)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* Cabecera */}
        <div className="mb-12">
          <p className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: "#3A9E5F" }}>
            Calendario escolar
          </p>
          <h2
            className="text-3xl sm:text-4xl font-extrabold leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: "#1a2e1a" }}
          >
            Próximos eventos
          </h2>
          <div className="flex gap-1 mt-3">
            <span className="h-1 w-8 rounded-full" style={{ background: "#3A9E5F" }} />
            <span className="h-1 w-4 rounded-full" style={{ background: "#6B7280" }} />
            <span className="h-1 w-3 rounded-full" style={{ background: "#F5B800" }} />
          </div>
        </div>

        {/* Grid principal: calendario + lista */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* ── Mini calendario ─────────────────────────────── */}
          <div className="bg-white/90 rounded-2xl border overflow-hidden" style={{ borderColor: "rgba(58,158,95,0.2)" }}>

            {/* Navegación mes */}
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ background: "#3A9E5F" }}
            >
              <button
                onClick={prevMonth}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Mes anterior"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="text-white font-bold text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {MONTHS_ES[currentMonth]} {currentYear}
              </span>
              <button
                onClick={nextMonth}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Mes siguiente"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div className="p-4">
              {/* Días de la semana */}
              <div className="grid grid-cols-7 mb-1">
                {WEEK_DAYS.map((d) => (
                  <div key={d} className="text-center text-xs font-bold text-gray-400 py-1">
                    {d}
                  </div>
                ))}
              </div>

              {/* Celdas del calendario */}
              <div className="grid grid-cols-7 gap-y-1">
                {calendarCells.map((day, idx) => {
                  if (day === null) return <div key={`empty-${idx}`} />;
                  const isToday =
                    day === today.getDate() &&
                    currentMonth === today.getMonth() &&
                    currentYear === today.getFullYear();
                  const isSelected  = day === selectedDay;
                  const hasEvents   = Boolean(eventsByDay[day]);
                  const dotColors   = eventsByDay[day]?.map((ev) => CATEGORY_STYLES[ev.category].dot) ?? [];

                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(isSelected ? null : day)}
                      className={`relative flex flex-col items-center justify-start pt-1.5 pb-2 rounded-xl text-sm font-semibold transition-all duration-150 min-h-[44px] ${
                        isSelected
                          ? "text-white"
                          : isToday
                          ? "text-[#1A5FA8]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                      style={
                        isSelected
                          ? { background: "#3A9E5F" }
                          : isToday
                          ? { background: "#e1f5e8", color: "#2A7A45" }
                          : {}
                      }
                    >
                      {day}
                      {hasEvents && (
                        <div className="flex gap-0.5 mt-0.5">
                          {dotColors.slice(0, 3).map((color, i) => (
                            <span
                              key={i}
                              className="w-1 h-1 rounded-full"
                              style={{ background: isSelected ? "rgba(255,255,255,0.8)" : color }}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Leyenda categorías */}
            <div className="px-4 pb-4 flex flex-wrap gap-x-4 gap-y-1.5">
              {(Object.keys(CATEGORY_STYLES) as EventCategory[]).map((cat) => (
                <span key={cat} className="flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="w-2 h-2 rounded-full" style={{ background: CATEGORY_STYLES[cat].dot }} />
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* ── Lista de eventos ─────────────────────────────── */}
          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-gray-400">
              {selectedDay
                ? `Eventos del ${selectedDay} de ${MONTHS_ES[currentMonth]}`
                : `Todos los eventos de ${MONTHS_ES[currentMonth]}`}
            </p>

            {selectedEvents.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-gray-300">
                <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm font-medium">Sin eventos este día</p>
              </div>
            ) : (
              selectedEvents.map((ev) => {
                const style = CATEGORY_STYLES[ev.category];
                return (
                  <div
                    key={ev.id}
                    className="flex gap-4 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-shadow duration-200"
                  >
                    {/* Fecha compacta */}
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-xl flex flex-col items-center justify-center text-center"
                      style={{ background: style.bg }}
                    >
                      <span className="text-xs font-bold uppercase" style={{ color: style.text, lineHeight: 1.1 }}>
                        {new Date(ev.date + "T00:00:00").toLocaleDateString("es-CL", { month: "short" })}
                      </span>
                      <span className="text-lg font-extrabold leading-none" style={{ color: style.text }}>
                        {new Date(ev.date + "T00:00:00").getDate()}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="flex flex-col gap-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{ background: style.bg, color: style.text }}
                        >
                          {ev.category}
                        </span>
                        <span className="text-xs text-gray-400">{formatShortDate(ev.date)}</span>
                      </div>
                      <p className="text-sm font-bold text-gray-900 leading-snug">{ev.title}</p>
                      {ev.description && (
                        <p className="text-xs text-gray-500 leading-relaxed">{ev.description}</p>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {/* Enlace al calendario completo */}
            <a
              href="/vida-escolar#calendario"
              className="self-start inline-flex items-center gap-2 text-sm font-semibold mt-2 transition-colors"
              style={{ color: "#1A5FA8" }}
            >
              Ver calendario completo
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}