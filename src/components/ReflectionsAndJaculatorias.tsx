import React from 'react';
import { ArrowLeft, Check, Copy, RefreshCw } from 'lucide-react';
import type {
  JaculatoriaOption,
  LiturgicalDayInfo,
  PatristicReflection,
  TraditionFilter,
} from '../types/liturgy';

interface ReflectionsAndJaculatoriasProps {
  day: LiturgicalDayInfo;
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
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-950 underline underline-offset-4 cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al resumen general</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
              03 · Patrística, Doctores y Magisterio · {day.formattedDate}
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950">
              Reflexiones de las Lecturas y Jaculatorias
            </h1>
            <p className="mt-2 text-sm text-stone-600 max-w-2xl">
              Meditación teológica y pastoral desde la Tradición viva de la Iglesia, junto con jaculatorias breves tomadas de la eucología del día.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filtrar reflexiones por fuente"
              className="flex flex-wrap items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded-md"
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
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-950'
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
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-md transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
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
            className="mt-6 p-4 border border-rose-200 bg-rose-50/70 text-rose-900 text-sm rounded-md"
          >
            {reflectionsError}
          </div>
        )}

        {/* Reflections Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visibleReflections.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-stone-200 rounded-sm p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
                  <span className="font-semibold text-stone-800">{item.tradition}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.sourceWork}</span>
                </div>

                <h2 className="mt-3 font-serif text-2xl font-semibold text-stone-950 leading-snug">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-stone-600">
                  {item.author} — {item.eraOrRole}
                </p>

                <blockquote className="mt-4 py-3 border-t border-b border-stone-200 font-serif italic text-lg text-stone-900 leading-relaxed">
                  {item.quote}
                </blockquote>

                <p className="mt-4 text-sm text-stone-700 leading-relaxed">
                  {item.reflection}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100">
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  Aplicación al seminario
                </p>
                <p className="mt-1.5 text-sm text-stone-800 leading-relaxed">
                  {item.pastoralApplication}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Jaculatorias del Día Picker */}
        <div className="mt-12 bg-white border border-stone-200 rounded-sm p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-stone-200">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Oración breve para la jornada
              </p>
              <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-stone-950">
                Opciones de Jaculatoria del Día (Eucología CEM)
              </h2>
            </div>
            <p className="text-xs text-stone-500">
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
                      ? 'border-stone-900 bg-[#FAFAF9]'
                      : 'border-stone-200 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                      <span className="font-semibold text-stone-800">{jac.moment}</span>
                      <span>{jac.euchologySource}</span>
                    </div>
                    <p className="mt-2.5 font-serif italic text-xl text-stone-950 leading-snug">
                      «{jac.text}»
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectJaculatoria(jac.id)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-stone-900 text-white'
                          : 'bg-stone-100 text-stone-800 hover:bg-stone-200'
                      }`}
                    >
                      {isSelected ? 'Elegida para hoy' : 'Elegir para hoy'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onCopyJaculatoriaText(jac.text, jac.id)}
                      aria-label={`Copiar jaculatoria de la ${jac.moment}`}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-stone-700 hover:text-stone-950 border border-stone-300 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-800" />
                          <span>Copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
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
