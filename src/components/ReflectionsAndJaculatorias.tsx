import React from 'react';
import { ArrowLeft, Check, Copy, RefreshCw } from 'lucide-react';
import type {
  JaculatoriaOption,
  LiturgicalDayInfo,
  PatristicReflection,
  TraditionFilter,
} from '../types/liturgy';
import {
  CatholicEmblem,
  SectionEmblemHeader,
  type CatholicSymbolName,
} from './CatholicEmblems';

const TRADITION_EMBLEMS: Record<Exclude<TraditionFilter, 'Todas'>, CatholicSymbolName> = {
  'Padres Apostólicos': 'ichthys',
  'Doctores de la Iglesia': 'holySpiritDove',
  Magisterio: 'papalKeys',
};

interface ReflectionsAndJaculatoriasProps {
  day: LiturgicalDayInfo;
  readingCitations?: string;
  reflections: PatristicReflection[];
  traditionFilter: TraditionFilter;
  onTraditionChange: (filter: TraditionFilter) => void;
  onGenerateAiReflections: () => void;
  reflectionsLoading: boolean;
  reflectionsError: string | null;
  jaculatorias: JaculatoriaOption[];
  selectedJaculatoriaId: string;
  onSelectJaculatoria: (id: string) => void;
  onCopyJaculatoriaText: (text: string, id: string) => void;
  copiedJacId: string | null;
  onBackHome: () => void;
}

const TRADITION_TABS: TraditionFilter[] = [
  'Todas',
  'Padres Apostólicos',
  'Doctores de la Iglesia',
  'Magisterio',
];

export const ReflectionsAndJaculatorias: React.FC<ReflectionsAndJaculatoriasProps> = ({
  day,
  readingCitations,
  reflections,
  traditionFilter,
  onTraditionChange,
  onGenerateAiReflections,
  reflectionsLoading,
  reflectionsError,
  jaculatorias,
  selectedJaculatoriaId,
  onSelectJaculatoria,
  onCopyJaculatoriaText,
  copiedJacId,
  onBackHome,
}) => {
  const visibleReflections =
    traditionFilter === 'Todas'
      ? reflections
      : reflections.filter((r) => r.tradition === traditionFilter);

  return (
    <section id="reflexiones" className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5046] hover:text-[#9E1C20] underline underline-offset-4 cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al resumen general</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C3]">
          <SectionEmblemHeader
            symbol="holySpiritDove"
            kicker={`05 · Patrística, Doctores y Magisterio · ${day.formattedDate}`}
            title="Reflexiones de las Lecturas y Jaculatorias"
            subtitle="Meditación teológica y pastoral renovada cada jornada sobre las lecturas del día, acompañada de jaculatorias breves tomadas de la eucología."
          >
            {readingCitations && (
              <p className="mt-2 text-xs text-[#1C1815]">
                <span className="font-semibold text-[#9E1C20]">Lecturas meditadas hoy: </span>
                <span className="font-mono">{readingCitations}</span>
              </p>
            )}
          </SectionEmblemHeader>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filtrar reflexiones por fuente"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EFE9DC] border border-[#DFD5C3] rounded-sm"
            >
              {TRADITION_TABS.map((tab) => {
                const isActive = traditionFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onTraditionChange(tab)}
                    className={`px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#FCFBF7] text-[#9E1C20] border border-[#D4C7B2] font-semibold'
                        : 'text-[#5A5046] hover:text-[#1C1815]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onGenerateAiReflections}
              disabled={reflectionsLoading}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${reflectionsLoading ? 'animate-spin' : ''}`} />
              <span>
                {reflectionsLoading ? 'Elaborando...' : 'Ampliar con IA'}
              </span>
            </button>
          </div>
        </div>

        {reflectionsError && (
          <div
            role="alert"
            className="mt-6 p-4 border border-[#9E1C20]/40 bg-[#F9EDED] text-[#7D1418] text-sm rounded-sm"
          >
            {reflectionsError}
          </div>
        )}

        {/* Reflections Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleReflections.map((item) => (
            <article
              key={item.id}
              className="bg-[#FCFBF7] border border-[#DFD5C3] border-t-2 border-t-[#9E1C20] rounded-sm p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5A5046] min-w-0">
                    <span className="font-semibold text-[#9E1C20]">{item.tradition}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.sourceWork}</span>
                  </div>
                  <CatholicEmblem
                    name={TRADITION_EMBLEMS[item.tradition]}
                    className="w-7 h-7"
                  />
                </div>

                <h2 className="mt-3 font-serif text-xl sm:text-2xl font-semibold text-[#1C1815] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#5A5046]">
                  {item.author} — {item.eraOrRole}
                </p>

                <blockquote className="mt-4 py-3 border-t border-b border-[#DFD5C3] font-serif italic text-base text-[#1C1815] leading-relaxed">
                  {item.quote}
                </blockquote>

                <p className="mt-4 text-sm text-[#1C1815] leading-relaxed">
                  {item.reflection}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#DFD5C3]/80">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  Aplicación al seminario
                </p>
                <p className="mt-1.5 text-sm text-[#1C1815] leading-relaxed">
                  {item.pastoralApplication}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Jaculatorias del Día Picker */}
        <div className="mt-12 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#DFD5C3]">
            <div className="flex items-center gap-3">
              <CatholicEmblem name="sacredHeart" className="w-9 h-9" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  Oración breve para la jornada
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1815]">
                  Opciones de Jaculatoria del Día (Eucología CEM)
                </h2>
              </div>
            </div>
            <p className="text-xs text-[#5A5046]">
              Elige una jaculatoria para repetir en los cambios de actividad o ante el Sagrario.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {jaculatorias.map((jac) => {
              const isSelected = jac.id === selectedJaculatoriaId;
              const isCopied = copiedJacId === jac.id;
              return (
                <div
                  key={jac.id}
                  className={`p-5 rounded-sm border transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#9E1C20] bg-[#F3EEE3]'
                      : 'border-[#DFD5C3] bg-[#F8F5EE]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5A5046]">
                      <span className="font-semibold text-[#9E1C20]">{jac.moment}</span>
                      <span>{jac.euchologySource}</span>
                    </div>
                    <p className="mt-2.5 font-serif italic text-lg sm:text-xl text-[#1C1815] leading-snug">
                      «{jac.text}»
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DFD5C3]/80 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectJaculatoria(jac.id)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-[#9E1C20] text-[#FCFBF7]'
                          : 'bg-[#FCFBF7] text-[#1C1815] hover:bg-[#EAE1D0] border border-[#D4C7B2]'
                      }`}
                    >
                      {isSelected ? 'Elegida para hoy' : 'Elegir para hoy'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onCopyJaculatoriaText(jac.text, jac.id)}
                      aria-label={`Copiar jaculatoria de la ${jac.moment}`}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#1C1815] bg-[#FCFBF7] hover:bg-[#EAE1D0] border border-[#D4C7B2] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2D5A36]" />
                          <span>Copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#9E1C20]" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
