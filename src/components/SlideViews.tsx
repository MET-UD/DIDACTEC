import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  directionData,
  identificationData,
  identityData,
  membersData,
  productsData,
  projectsData,
  researchData,
  SlideMeta,
  trainingData,
} from "../data/presentationData";

interface SlideHeaderProps {
  slide: SlideMeta;
}

export function SlideHeader({ slide }: SlideHeaderProps) {
  return (
    <header className="mb-7 sm:mb-9 pb-5 border-b border-[#E5E9F0] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-[0.06em] text-[#33843f]">
          {slide.section}
        </p>
        <h1 className="mt-1.5 text-[clamp(1.65rem,3vw,2.35rem)] font-bold tracking-tight text-[#17331C] leading-tight">
          {slide.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-[#52606D] mt-1">
          {slide.subtitle}
        </p>
      </div>
      <div className="text-left sm:text-right shrink-0">
        <span className="block font-display text-sm font-bold tracking-tight text-[#17331C] whitespace-nowrap">
          Grupo de Investigación DIDACTEC
        </span>
        <span className="block text-xs text-[#64748B] whitespace-nowrap">
          Universidad Distrital Francisco José de Caldas
        </span>
      </div>
    </header>
  );
}

const DIDACTEC_LOGO_SRC =
  "/assets/aistudio/26_-_GRUPO_DE_INVESTIGACIO_N_DIDACTEC_6e809e09.png";

interface CoverSlideProps {
  onStart: () => void;
}

function CoverSlide({ onStart }: CoverSlideProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-[470px] flex flex-col items-center justify-center py-6">
      <div className="w-full max-w-4xl flex flex-col items-center">
        {imgError ? (
          <div className="text-center px-6 py-10 rounded-xl bg-[#F3F8F4] border border-[#D7E8DA]">
            <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#33843f]">
              DIDACTEC
            </span>
            <span className="block text-sm text-[#475569] mt-2">
              Didáctica de la Tecnología
            </span>
          </div>
        ) : (
          <img
            src={DIDACTEC_LOGO_SRC}
            alt="DIDACTEC — Didáctica de la Tecnología"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full max-w-[540px] sm:max-w-[620px] h-auto max-h-[340px] object-contain mx-auto block select-none"
          />
        )}

        <div className="mt-8 flex items-center justify-center">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#33843f] text-white text-sm font-semibold hover:bg-[#266830] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Comenzar recorrido</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

function IdentificationSlide() {
  return (
    <div className="space-y-5">
      <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-4xl">
        {identificationData.intro}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {identificationData.fields.map((item) => (
          <div
            key={item.label}
            className={`bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl px-4 py-3.5 flex flex-col justify-between ${
              item.wide ? "sm:col-span-2 lg:col-span-3" : ""
            }`}
          >
            <span className="text-[11px] font-semibold tracking-[0.04em] text-[#64748B]">
              {item.label}
            </span>
            <strong className="mt-1.5 text-sm font-semibold text-[#17331C] leading-snug font-sans tabular-nums">
              {item.value}
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function IdentitySlide() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        <article className="bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl p-6 flex flex-col justify-start">
          <span className="font-mono text-xs font-semibold text-[#33843f] tabular-nums">
            01 · Misión
          </span>
          <h2 className="text-xl font-bold text-[#17331C] mt-1.5 mb-3">
            Misión
          </h2>
          <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
            {identityData.mission}
          </p>
        </article>

        <article className="bg-[#F2F6F3] border border-[#D9E6DC] rounded-xl p-6 flex flex-col justify-start">
          <span className="font-mono text-xs font-semibold text-[#33843f] tabular-nums">
            02 · Visión
          </span>
          <h2 className="text-xl font-bold text-[#17331C] mt-1.5 mb-3">
            Visión
          </h2>
          <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed">
            {identityData.vision}
          </p>
        </article>
      </div>

      <div className="pt-5 border-t border-[#E5E9F0]">
        <h2 className="text-lg font-bold text-[#17331C] mb-3">
          Objetivos identificados
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {identityData.objectives.map((objective, idx) => (
            <div
              key={objective}
              className="bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl px-4 py-3.5 flex items-start gap-3"
            >
              <span className="font-mono text-xs font-semibold text-[#33843f] tabular-nums pt-0.5 shrink-0">
                0{idx + 1}
              </span>
              <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed">
                {objective}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResearchSlide() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentLine = researchData.lines[activeIndex];

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label="Líneas de investigación de DIDACTEC"
        className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#EFF2F5] border border-[#E2E6EC] rounded-xl"
      >
        {researchData.lines.map((line, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={line.code}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] ${
                isActive
                  ? "bg-[#33843f] text-white"
                  : "text-[#475569] hover:text-[#17331C] hover:bg-white/80"
              }`}
            >
              {line.title}
            </button>
          );
        })}
      </div>

      <div className="bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl p-6 space-y-5">
        <div>
          <span className="text-xs font-semibold text-[#33843f]">
            {currentLine.videoUrl ? "Material audiovisual" : "Línea de investigación"}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#17331C] mt-1 mb-2">
            {currentLine.title}
          </h2>
          {currentLine.description && (
            <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-3xl">
              {currentLine.description}
            </p>
          )}
        </div>

        {currentLine.videoUrl ? (
          <div className="pt-2">
            <div className="w-full max-w-[640px] mx-auto aspect-video rounded-xl overflow-hidden border border-[#E2E6EC] bg-black">
              <iframe
                width="560"
                height="315"
                src={currentLine.videoUrl}
                title="YouTube video player"
                frameBorder={0}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        ) : (
          currentLine.topics && (
            <div className="pt-4 border-t border-[#E2E6EC]">
              <span className="block text-xs font-semibold text-[#64748B] mb-3">
                Temáticas
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentLine.topics.map((topic, idx) => (
                  <div
                    key={topic.title}
                    className="bg-white border border-[#E2E6EC] rounded-lg p-4 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-semibold text-[#33843f] tabular-nums pt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[13px] sm:text-sm font-semibold text-[#17331C] leading-snug">
                        {topic.title}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed mt-1.5">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function MembersSlide() {
  const [view, setView] = useState<"current" | "historical">("current");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Integrantes y vinculaciones registradas"
          className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#EFF2F5] border border-[#E2E6EC] rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "current"}
            onClick={() => setView("current")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] ${
              view === "current"
                ? "bg-[#33843f] text-white"
                : "text-[#475569] hover:text-[#17331C] hover:bg-white/80"
            }`}
          >
            Integrantes actuales
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "historical"}
            onClick={() => setView("historical")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33843f] ${
              view === "historical"
                ? "bg-[#33843f] text-white"
                : "text-[#475569] hover:text-[#17331C] hover:bg-white/80"
            }`}
          >
            Vinculaciones históricas
          </button>
        </div>

        <span className="text-xs text-[#64748B] font-mono tabular-nums">
          Total identificado: {membersData.current.length} actuales ·{" "}
          {membersData.historical.length} históricas
        </span>
      </div>

      <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
        {membersData.intro}
      </p>

      {view === "current" ? (
        <div className="overflow-x-auto bg-white border border-[#E2E6EC] rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E2E6EC] bg-[#F7F8FA] text-xs font-semibold text-[#475569]">
                <th className="py-2.5 px-4">Nombre</th>
                <th className="py-2.5 px-4 font-mono tabular-nums">
                  Inicio de vinculación registrado
                </th>
                <th className="py-2.5 px-4">Estado en registro consultado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF1F5] text-xs sm:text-[13px]">
              {membersData.current.map((member) => (
                <tr key={member.name} className="hover:bg-[#F8FAFC]">
                  <td className="py-2.5 px-4 font-semibold text-[#17331C]">
                    {member.name}
                  </td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-[#334155]">
                    {member.startYear}
                  </td>
                  <td className="py-2.5 px-4 text-[#33843f] font-medium">
                    {member.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="overflow-x-auto max-h-[340px] overflow-y-auto bg-white border border-[#E2E6EC] rounded-xl">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#F7F8FA] z-10">
              <tr className="border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
                <th className="py-2.5 px-4">Nombre</th>
                <th className="py-2.5 px-4 font-mono tabular-nums">
                  Fecha inicio
                </th>
                <th className="py-2.5 px-4">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF1F5] text-xs sm:text-[13px]">
              {membersData.historical.map((member) => (
                <tr key={`${member.name}-${member.startDate}`} className="hover:bg-[#F8FAFC]">
                  <td className="py-2 px-4 font-medium text-[#17331C]">
                    {member.name}
                  </td>
                  <td className="py-2 px-4 font-mono tabular-nums text-[#475569] whitespace-nowrap">
                    {member.startDate}
                  </td>
                  <td className="py-2 px-4 text-[#33843f] font-medium whitespace-nowrap">
                    {member.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

function DirectionSlide() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1.25fr] gap-6 items-stretch">
      <div className="bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl p-6 flex flex-col justify-between gap-5">
        <div>
          <span className="font-mono text-xs font-semibold text-[#33843f]">
            Dirección académica
          </span>
          <h2 className="text-2xl font-bold text-[#17331C] mt-1.5">
            {directionData.name}
          </h2>
          <p className="text-xs sm:text-[13px] font-medium text-[#52606D] mt-1">
            {directionData.roles.join(" · ")}
          </p>

          <p className="mt-4 text-sm text-[#334155] leading-relaxed">
            {directionData.bio}
          </p>
        </div>

        <div className="pt-4 border-t border-[#E2E6EC]">
          <span className="block text-xs font-semibold text-[#64748B] mb-2.5">
            Formación reportada
          </span>
          <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#1E293B]">
            {directionData.education.map((deg) => (
              <li key={deg} className="flex items-start gap-2">
                <span className="text-[#33843f] font-bold" aria-hidden="true">
                  ·
                </span>
                <span>{deg}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-[#F2F6F3] border border-[#D9E6DC] rounded-xl p-6 flex flex-col justify-between gap-5">
        <div>
          <span className="font-mono text-xs font-semibold text-[#33843f]">
            Temáticas y trabajos vinculados
          </span>
          <h3 className="text-lg font-bold text-[#17331C] mt-1.5 mb-4">
            Aportes destacados en los perfiles consultados
          </h3>

          <div className="space-y-3">
            {directionData.highlights.map((item, idx) => (
              <div
                key={item}
                className="bg-white border border-[#E2E6EC] rounded-lg px-4 py-3.5 flex items-start gap-3"
              >
                <span className="font-mono text-xs font-semibold text-[#33843f] tabular-nums pt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-xs sm:text-sm font-medium text-[#1E293B] leading-snug">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="pt-4 border-t border-[#D9E6DC] text-xs sm:text-[13px] text-[#334155] leading-relaxed">
          {directionData.closing}
        </p>
      </div>
    </div>
  );
}

function ProjectsSlide() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm sm:text-base font-bold text-[#17331C]">
          Proyectos destacados
        </h2>

        <span className="text-xs text-[#64748B]">
          Registros históricos de GrupLAC
        </span>
      </div>

      <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
        {projectsData.intro}
      </p>

      <div className="overflow-x-auto max-h-[340px] overflow-y-auto bg-white border border-[#E2E6EC] rounded-xl">
        <table className="w-full text-left border-collapse min-w-[620px]">
          <thead className="sticky top-0 bg-[#F7F8FA] z-10">
            <tr className="border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
              <th className="py-2.5 px-4 w-28">Periodo/año</th>
              <th className="py-2.5 px-4">Proyecto o tema</th>
              <th className="py-2.5 px-4">
                Investigadores mencionados en el registro consultado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF1F5] text-xs sm:text-[13px]">
            {projectsData.projects.map((proj) => (
              <tr key={`${proj.period}-${proj.title}`} className="align-top hover:bg-[#F8FAFC]">
                <td className="py-2.5 px-4 font-mono tabular-nums font-semibold text-[#33843f] whitespace-nowrap">
                  {proj.period}
                </td>
                <td className="py-2.5 px-4 font-medium text-[#17331C] leading-snug">
                  {proj.title}
                </td>
                <td className="py-2.5 px-4 text-[#475569] leading-snug">
                  {proj.researchers}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type ProductFilter =
  | "books"
  | "articles"
  | "multimedia"
  | "software-ova";

function ProductsSlide() {
  const [filter, setFilter] = useState<ProductFilter>("books");

  const filteredItems = productsData.items.filter((item) => {
    if (filter === "articles") {
      return (
        item.type === "Artículo de investigación" ||
        item.type === "Capítulo de libro"
      );
    }
    if (filter === "multimedia") {
      return item.type === "Material multimedia";
    }
    if (filter === "software-ova") {
      return (
        item.type === "Desarrollo de software" ||
        item.type === "Recurso educativo digital" ||
        item.type === "Objeto virtual de aprendizaje"
      );
    }
    return false;
  });

  return (
    <div className="space-y-4">
      <p className="text-xs sm:text-[13px] text-[#334155] leading-relaxed">
        {productsData.intro}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filtrar productos identificados"
          className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#EFF2F5] border border-[#E2E6EC] rounded-xl"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filter === "books"}
            onClick={() => setFilter("books")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === "books"
                ? "bg-[#33843f] text-white"
                : "text-[#475569] hover:text-[#17331C] hover:bg-white/80"
            }`}
          >
            Libros
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "articles"}
            onClick={() => setFilter("articles")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === "articles"
                ? "bg-[#33843f] text-white"
                : "text-[#475569] hover:text-[#17331C] hover:bg-white/80"
            }`}
          >
            Artículos y capítulos
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "multimedia"}
            onClick={() => setFilter("multimedia")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === "multimedia"
                ? "bg-[#33843f] text-white"
                : "text-[#475569] hover:text-[#17331C] hover:bg-white/80"
            }`}
          >
            Material multimedia
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "software-ova"}
            onClick={() => setFilter("software-ova")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === "software-ova"
                ? "bg-[#33843f] text-white"
                : "text-[#475569] hover:text-[#17331C] hover:bg-white/80"
            }`}
          >
            Software, RED y OVA
          </button>
        </div>

        <span className="font-mono text-xs text-[#64748B] tabular-nums">
          {filter === "books"
            ? `${productsData.books.length} libros registrados`
            : `Mostrando ${filteredItems.length} de ${productsData.items.length}`}
        </span>
      </div>

      {filter === "books" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {productsData.books.map((book, idx) => (
            <article
              key={book.title}
              className="bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl px-5 py-4 flex items-start gap-3.5"
            >
              <span className="font-mono text-xs font-semibold text-[#33843f] tabular-nums pt-0.5 shrink-0">
                0{idx + 1}
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-[#17331C] leading-snug">
                  {book.title}
                </h2>
                <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mt-1.5">
                  {book.authors}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto max-h-[260px] overflow-y-auto bg-white border border-[#E2E6EC] rounded-xl">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead className="sticky top-0 bg-[#F7F8FA] z-10">
              <tr className="border-b border-[#E2E6EC] text-xs font-semibold text-[#475569]">
                <th className="py-2.5 px-4">Producto o resultado identificado</th>
                <th className="py-2.5 px-4 w-36 font-mono tabular-nums">
                  Año aprox. / registro
                </th>
                <th className="py-2.5 px-4 w-56">Tipo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF1F5] text-xs sm:text-[13px]">
              {filteredItems.map((item) => (
                <tr key={item.title} className="hover:bg-[#F8FAFC]">
                  <td className="py-2.5 px-4 font-medium text-[#17331C] leading-snug">
                    {item.title}
                  </td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-[#334155]">
                    {item.year}
                  </td>
                  <td className="py-2.5 px-4 text-[#475569]">{item.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}

function TrainingSlide() {
  return (
    <div className="space-y-5">
      <p className="text-sm sm:text-[15px] text-[#334155] leading-relaxed max-w-4xl">
        {trainingData.intro}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {trainingData.topics.map((topic, idx) => (
          <div
            key={topic}
            className="bg-[#F7F8FA] border border-[#E2E6EC] rounded-xl px-4 py-3.5 flex items-start gap-3"
          >
            <span className="font-mono text-xs font-semibold text-[#33843f] tabular-nums pt-0.5 shrink-0">
              0{idx + 1}
            </span>
            <p className="text-xs sm:text-sm font-medium text-[#17331C] leading-snug">
              {topic}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

interface SlideContentProps {
  slide: SlideMeta;
  onNext: () => void;
}

export function SlideContent({ slide, onNext }: SlideContentProps) {
  switch (slide.type) {
    case "cover":
      return <CoverSlide onStart={onNext} />;
    case "identification":
      return <IdentificationSlide />;
    case "identity":
      return <IdentitySlide />;
    case "research":
      return <ResearchSlide />;
    case "members":
      return <MembersSlide />;
    case "direction":
      return <DirectionSlide />;
    case "projects":
      return <ProjectsSlide />;
    case "products":
      return <ProductsSlide />;
    case "training":
      return <TrainingSlide />;
  }
}
