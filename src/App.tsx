import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  List,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { SlideContent, SlideHeader } from "./components/SlideViews";
import { contentMenu, slides } from "./data/presentationData";

export default function App() {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const slide = slides[current];
  const isSpecialSlide = slide.type === "cover";

  const next = () => setCurrent((v) => Math.min(slides.length - 1, v + 1));
  const previous = () => setCurrent((v) => Math.max(0, v - 1));

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (menuOpen) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") previous();
      if (e.key === "Home") setCurrent(0);
      if (e.key === "End") setCurrent(slides.length - 1);
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    window.addEventListener("keydown", handleKey);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [menuOpen]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handleSelectSection = (slideIndex: number) => {
    setCurrent(slideIndex);
    setMenuOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#EFF2F5] text-[#334155] relative overflow-x-hidden">

        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                key="menu-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-40 bg-[#0F172A]/25"
                aria-hidden="true"
              />

              <motion.aside
                key="lateral-menu"
                id="lateral-content-menu"
                aria-label="Menú lateral de contenidos"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-y-0 left-0 z-50 w-[min(360px,88vw)] bg-white border-r border-[#E2E6EC] shadow-[0_24px_60px_rgba(15,23,42,0.16)] flex flex-col"
              >
                <div className="px-6 py-5 border-b border-[#EAECEF] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#64748B]">
                      Contenido
                    </span>
                    <h2 className="text-lg font-bold text-[#1E293B] leading-tight mt-0.5">
                      Menú principal
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Cerrar menú lateral"
                    className="p-2 rounded-lg text-[#475569] hover:bg-[#F5F6F8] hover:text-[#1E293B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f]"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
                  {contentMenu.map((section) => {
                    const isActive =
                      current >= section.slideIndex &&
                      current <= section.endSlideIndex;

                    return (
                      <button
                        key={section.code}
                        type="button"
                        onClick={() => handleSelectSection(section.slideIndex)}
                        className={`w-full flex items-start gap-3 px-4 py-3.5 rounded-xl text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] ${
                          isActive
                            ? "bg-[#EBF5ED] text-[#266830]"
                            : "text-[#334155] hover:bg-[#F5F6F8]"
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums pt-0.5 shrink-0 ${
                            isActive ? "text-[#266830]" : "text-[#33843f]"
                          }`}
                        >
                          {section.code}
                        </span>
                        <span
                          className={`text-sm leading-snug ${
                            isActive ? "font-bold" : "font-medium"
                          }`}
                        >
                          {section.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                {current !== 0 && (
                  <div className="px-6 py-4 border-t border-[#EAECEF]">
                    <button
                      type="button"
                      onClick={() => handleSelectSection(0)}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#F5F6F8] border border-[#E2E5EA] text-xs font-semibold text-[#334155] hover:bg-[#ECEEF2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f]"
                    >
                      Volver a la portada
                    </button>
                  </div>
                )}
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        <main className="relative z-10 flex-1 flex flex-col justify-center py-6 sm:py-10 px-4 sm:px-8">
          <section
            aria-live="polite"
            className={`w-full max-w-[1200px] mx-auto bg-white border border-[#EAEEF2] rounded-2xl p-6 sm:p-12 lg:px-16 lg:py-14 shadow-[0_18px_50px_rgba(15,23,42,0.06)] min-h-[560px] lg:min-h-[620px] flex flex-col ${
              isSpecialSlide ? "justify-center" : "justify-start"
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                {!isSpecialSlide && <SlideHeader slide={slide} />}
                <SlideContent slide={slide} onNext={next} />
              </motion.div>
            </AnimatePresence>
          </section>
        </main>

        <footer className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-8 pb-7 pt-1 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="lateral-content-menu"
              aria-label="Abrir menú lateral de contenidos"
              title="Menú de contenidos"
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-[#E2E6EC] bg-white text-[#475569] hover:bg-[#F7F8FA] text-xs sm:text-[13px] font-semibold transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] shadow-xs whitespace-nowrap shrink-0"
            >
              <List className="w-4 h-4 text-[#33843f]" aria-hidden="true" />
              <span className="hidden sm:inline">Menú</span>
            </button>

            <button
              type="button"
              onClick={previous}
              disabled={current === 0}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-[#33843f] text-white text-xs sm:text-[13px] font-semibold hover:bg-[#266830] disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>
          </div>

          <div className="flex-1 max-w-[380px] mx-auto">
            <div className="flex items-center justify-between font-mono text-xs tabular-nums text-[#64748B] mb-1.5">
              <span className="hidden sm:inline font-sans text-xs font-medium text-[#475569] truncate pr-2">
                {slide.section}
              </span>
              <span className="ml-auto font-semibold text-[#475569]">
                {String(current + 1).padStart(2, "0")} /{" "}
                {String(slides.length).padStart(2, "0")}
              </span>
            </div>
            <div className="h-1.5 bg-[#DCE1E7] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#33843f] rounded-full transition-all duration-200 ease-out"
                style={{ width: `${((current + 1) / slides.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={
                isFullscreen
                  ? "Salir de pantalla completa"
                  : "Ver en pantalla completa"
              }
              title={
                isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"
              }
              className="inline-flex items-center justify-center p-2.5 rounded-lg border border-[#E2E6EC] bg-white text-[#475569] hover:bg-[#F7F8FA] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] shadow-xs"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={next}
              disabled={current === slides.length - 1}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-[#33843f] text-white text-xs sm:text-[13px] font-semibold hover:bg-[#266830] disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] shadow-xs"
            >
              <span>Siguiente</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
