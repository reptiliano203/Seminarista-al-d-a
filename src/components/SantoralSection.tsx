import React from 'react';
import { ArrowLeft, Calendar } from 'lucide-react';
import type { EuchologySet, LiturgicalDayInfo, SaintEntry } from '../types/liturgy';
import { SafeImage } from './SafeImage';

interface SantoralSectionProps {
  day: LiturgicalDayInfo;
  selectedDate: string;
  onDateChange: (date: string) => void;
  saints: SaintEntry[];
  euchology: EuchologySet;
  onBackHome: () => void;
}

export const SantoralSection: React.FC<SantoralSectionProps> = ({
  day,
  selectedDate,
  onDateChange,
  saints,
  euchology,
  onBackHome,
}) => {
  return (
    <section id="santoral" className="py-10 sm:py-14 bg-white">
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
              03 · Martirologio Romano y Calendario CEM · {day.formattedDate}
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950">
              Santoral del Día
            </h1>
            <p className="mt-2 text-sm text-stone-600 max-w-2xl">
              Memoria litúrgica, semblanza biográfica, patronazgos y enseñanza espiritual de los santos y beatos conmemorados en esta fecha.
            </p>
          </div>

          <div className="w-full sm:w-64">
            <label
              htmlFor="santoral-date-input"
              className="block text-xs font-medium text-stone-600 mb-1.5"
            >
              Consultar santoral de otra fecha
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="santoral-date-input"
                type="date"
                value={selectedDate}
                onChange={(e) => onDateChange(e.target.value)}
                className="w-full min-h-[42px] pl-9 pr-3 py-2 text-sm text-stone-900 bg-stone-50 border border-stone-300 rounded-md tabular-nums focus:outline-none focus:border-stone-900"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Saints Biographies Column */}
          <div className="lg:col-span-8 space-y-8 divide-y divide-stone-200">
            {saints.map((saint) => (
              <article key={saint.name} className="pt-8 first:pt-0">
                <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
                  <span className="font-semibold text-stone-800">{saint.rankLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{saint.century}</span>
                  {saint.isMexicanOrCEM && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-stone-900">Calendario propio CEM (México)</span>
                    </>
                  )}
                </div>

                <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-950">
                  {saint.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-stone-600">{saint.title}</p>

                <p className="mt-4 text-base text-stone-800 leading-relaxed max-w-prose">
                  {saint.biography}
                </p>

                <blockquote className="mt-5 py-3 border-t border-b border-stone-200 font-serif italic text-xl text-stone-900 leading-relaxed max-w-prose">
                  {saint.spiritualQuote}
                </blockquote>

                <p className="mt-3 text-xs text-stone-500">
                  <span className="font-semibold text-stone-700">Patronazgo e intercesión:</span>{' '}
                  {saint.patronage}
                </p>
              </article>
            ))}
          </div>

          {/* Manuscript Art + CEM Memorial Euchology Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-stone-200 bg-[#FAFAF9] rounded-sm p-6">
              <div className="overflow-hidden border border-stone-200 bg-stone-100 rounded-sm">
                <SafeImage
                  src="/src/assets/images/saint_manuscript_art_1797355527177.jpg"
                  alt="Manuscrito litúrgico iluminado con rama de olivo y orla dorada"
                  className="w-full h-64 object-cover"
                  fallbackTitle="Martirologio Romano"
                />
              </div>
              <p className="mt-2 font-serif italic text-xs text-stone-500">
                Fig. 2 — Códice litúrgico del Martirologio y memoria de los santos.
              </p>

              <div className="mt-6 pt-5 border-t border-stone-200 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  Conmemoración en la Liturgia (CEM)
                </p>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {day.cemNote}
                </p>
                <div className="pt-3 border-t border-stone-200">
                  <p className="text-xs font-semibold text-stone-900">
                    Oración Colecta sugerida
                  </p>
                  <p className="mt-1 text-sm text-stone-700 leading-relaxed">
                    {euchology.colecta}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
