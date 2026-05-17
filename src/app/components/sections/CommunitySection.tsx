// src/components/sections/CommunitySection.tsx
'use client'; // Elimina esta línea si no estás usando Next.js App Router y es React puro con Vite

import { useState } from "react";

// ─── Interfaces de TypeScript (Tipado Estricto) ──────────────────────────────
interface TabContent {
  id: string;
  label: string;
  content: string;
  ctaLabel?: string;
  ctaHref?: string;
}

interface CommunityPanel {
  id: string;
  tag: string;
  title: string;
  lead: string;
  icon: string;
  accentColor: string; // Hexadecimal para Tailwind v4 dinámico (ej: '#3A9E5F')
  tabs: TabContent[];
}

// ─── Estructura de Datos Centralizada ─────────────────────────────────────────
const COMMUNITY_DATA: CommunityPanel[] = [
  {
    id: "padres",
    tag: "Apoderados",
    title: "Centro General de\nPadres y Apoderados",
    lead: "Organismo que conecta, apoya y representa a las familias dentro de nuestra comunidad educativa, impulsando mejoras en beneficio de todos.",
    icon: "ti-users", 
    accentColor: "#3A9E5F", // Verde institucional
    tabs: [
      {
        id: "quienes",
        label: "¿Quiénes somos?",
        content:
          "El Centro General de Padres y Apoderados del Colegio San Luis de Alba es un organismo que permite conectar, apoyar, resolver y aportar en la relación entre colegio y apoderados, siendo parte de la comunidad e impulsando mejoras e iniciativas en beneficio de todos.\n\nLa participación y el compromiso de las familias es el factor clave para representarlas al interior de la comunidad escolar.",
        ctaLabel: "Ver Directiva",
        ctaHref: "#directiva",
      },
      {
        id: "rol",
        label: "Nuestro Rol",
        content:
          "Propiciamos la cooperación activa entre las familias y el establecimiento, apoyamos las actividades académicas o recreativas, y gestionamos proyectos propuestos por la comunidad para mejorar la experiencia escolar diaria de los estudiantes.",
        ctaLabel: "Descargar Estatutos",
        ctaHref: "#estatutos",
      },
    ],
  },
  {
    id: "alumnos",
    tag: "Alumnos",
    title: "Centro de\nAlumnos (CAA)",
    lead: "Liderazgo estudiantil activo que representa con orgullo la voz, los intereses y los proyectos de nuestros estudiantes.",
    icon: "ti-school",
    accentColor: "#F5B800", // Amarillo/Oro
    tabs: [
      {
        id: "caa-info",
        label: "Directiva CAA",
        content:
          "El Centro de Alumnos busca promover el pensamiento crítico, la libre expresión, la sana convivencia y la organización de actividades culturales, deportivas y sociales que fortalezcan nuestra identidad escolar.",
        ctaLabel: "Ver Calendario de Actividades",
        ctaHref: "#actividades",
      },
    ],
  },
];

export default function CommunitySection() {
  const [activePanelId, setActivePanelId] = useState<string>(COMMUNITY_DATA[0].id);
  
  // Encontrar el panel de datos seleccionado actualmente
  const currentPanel = COMMUNITY_DATA.find((p) => p.id === activePanelId) || COMMUNITY_DATA[0];
  
  // Estado para la pestaña interna activa dentro del panel seleccionado
  const [activeTabId, setActiveTabId] = useState<string>(currentPanel.tabs[0]?.id);

  // Manejador de cambio de panel principal (mantiene consistente el estado del sub-tab)
  const handlePanelChange = (panelId: string) => {
    setActivePanelId(panelId);
    const targetPanel = COMMUNITY_DATA.find((p) => p.id === panelId);
    if (targetPanel && targetPanel.tabs.length > 0) {
      setActiveTabId(targetPanel.tabs[0].id);
    }
  };

  const currentTab = currentPanel.tabs.find((t) => t.id === activeTabId) || currentPanel.tabs[0];

  return (
    <section className="relative min-h-screen w-full bg-[#050c07] text-white py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Luces de Fondo Ambientales (Efecto Glow/Glow-mesh como en la imagen de referencia) */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#3A9E5F]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] bg-[#F5B800]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Cabecera Principal */}
        <div className="mb-16 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#3A9E5F]/10 text-[#6ED99A] border border-[#3A9E5F]/20 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3A9E5F] animate-pulse" />
            Nuestra comunidad
          </span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-4">
            Comunidad San Luis
          </h2>
          <p className="text-neutral-400 text-lg font-light">
            Conoce los estamentos que dan vida a nuestro proyecto educativo y cómo nos organizamos.
          </p>
        </div>

        {/* Barra de Navegación de Paneles Flotante (Glassmorphism de la imagen) */}
        <div className="flex gap-2 p-1.5 bg-neutral-900/60 backdrop-blur-xl border border-white/5 rounded-2xl w-fit mb-12 shadow-inner">
          {COMMUNITY_DATA.map((panel) => {
            const isSelected = panel.id === activePanelId;
            return (
              <button
                key={panel.id}
                onClick={() => handlePanelChange(panel.id)}
                className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  isSelected
                    ? "bg-white/10 text-white shadow-lg border border-white/10 backdrop-blur-sm"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {panel.tag}
              </button>
            );
          })}
        </div>

        {/* Grid Asimétrico Bento Style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tarjeta Izquierda (Fija de Presentación de Estamento - Toma 5 de 12 columnas) */}
          <div className="lg:col-span-5 bg-gradient-to-b from-neutral-900/90 to-neutral-900/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:p-10 shadow-2xl relative overflow-hidden group min-h-[400px] flex flex-col justify-between">
            {/* Detalle visual superior reactivo al color de acento */}
            <div 
              className="absolute top-0 left-0 right-0 h-[3px] transition-all duration-500"
              style={{ backgroundColor: currentPanel.accentColor }}
            />

            <div>
              {/* Contenedor de Icono */}
              <div 
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-6 transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundColor: `${currentPanel.accentColor}15`, color: currentPanel.accentColor }}
              >
                <i className={`${currentPanel.icon} text-lg`}></i>
              </div>
              
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2 block">
                {currentPanel.tag}
              </span>
              
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white whitespace-pre-line leading-tight">
                {currentPanel.title}
              </h3>
            </div>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light mt-6">
              {currentPanel.lead}
            </p>
          </div>

          {/* Columna Derecha (Interactiva de Contenidos - Toma 7 de 12 columnas) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tabs Internos Minimalistas */}
            <div className="flex border-b border-white/10 overflow-x-auto scrollbar-none">
              {currentPanel.tabs.map((tab) => {
                const isTabActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`pb-4 px-4 text-sm font-medium transition-all relative whitespace-nowrap ${
                      isTabActive 
                        ? "text-white font-semibold" 
                        : "text-neutral-500 hover:text-neutral-300"
                    }`}
                  >
                    {tab.label}
                    {isTabActive && (
                      <span 
                        className="absolute bottom-0 left-0 right-0 h-[2px] transition-all duration-300"
                        style={{ backgroundColor: currentPanel.accentColor }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Contenedor de Contenido Variable */}
            <div className="bg-neutral-950/30 border border-white/5 rounded-3xl p-8 min-h-[280px] flex flex-col justify-between backdrop-blur-sm shadow-xl">
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-light">
                {currentTab?.content}
              </p>

              {/* Botón Call To Action Inferior */}
              {currentTab?.ctaLabel && (
                <div className="mt-8 pt-6 border-t border-white/5">
                  <a
                    href={currentTab.ctaHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all group/btn"
                    style={{ color: currentPanel.accentColor }}
                  >
                    {currentTab.ctaLabel}
                    <span className="transform transition-transform duration-300 group-hover/btn:translate-x-1">
                      →
                    </span>
                  </a>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}