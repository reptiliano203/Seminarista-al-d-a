import React from 'react';
import { ArrowLeft, Check, Copy, Sparkles } from 'lucide-react';
import type { LiturgicalDayInfo, MonicionesSet } from '../types/liturgy';

interface MonicionesSectionProps {
  day: LiturgicalDayInfo;
  occasion: string;
  customContext: string;
  onOccasionChange: (occasion: string) => void;
  onCustomContextChange: (ctx: string) => void;
  onAdaptLocal: () => void;
  onAdaptWithAi: () => void;
  moniciones: MonicionesSet;
  aiLoading: boolean;
  aiError: string | null;
  monicionesCopied: boolean;
  onCopyMoniciones: () => void;
  onBackHome: () => void;
}

const OCCASION_PRESETS = [
  'Celebración ferial ordinaria',
  'Aniversario sacerdotal',
  'Solemnidad',
  'Fiesta importante',
  'Misa por las vocaciones',
  'Aniversario luctuoso / Difuntos',
];

export const MonicionesSection: React.FC<MonicionesSectionProps> = ({
  day,
  occasion,
  customContext,
  onOccasionChange,
  onCustomContextChange,
  onAdaptLocal,
  onAdaptWithAi,
  moniciones,
  aiLoading,
  aiError,
  monicionesCopied,
  onCopyMoniciones,
  onBackHome,
}) => {
  return (
    <section id="moniciones" className="py-10 sm:py-14 bg-white">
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

        <div className="pb-8 border-b border-stone-200">
          <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
            04 · Servicio del Ambón · {day.formattedDate}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950">
            Moniciones Diarias Adaptables
          </h1>
          <p className="mt-2 text-sm text-stone-600 max-w-2xl">
            Indica el motivo o carácter de la celebración (aniversario sacerdotal, solemnidad, fiesta importante, vocaciones o intención particular) para adaptar las moniciones de entrada, lecturas y Evangelio.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <label
                htmlFor="monicion-occasion-select"
                className="block text-xs font-medium text-stone-700 mb-1.5"
              >
                Motivo o tipo de celebración
              </label>
              <select
                id="monicion-occasion-select"
                value={occasion}
                onChange={(e) => onOccasionChange(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm text-stone-900 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:border-stone-900"
              >
                {OCCASION_PRESETS.map((preset) => (
                  <option key={preset} value={preset}>
                    {preset}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="monicion-custom-context"
                className="block text-xs font-medium text-stone-700 mb-1.5"
              >
                Detalle específico (opcional)
              </label>
              <input
                id="monicion-custom-context"
                type="text"
                value={customContext}
                onChange={(e) => onCustomContextChange(e.target.value)}
                placeholder="Ej. 25 aniversario sacerdotal del P. José María, o Fiesta patronal"
                className="w-full min-h-[42px] px-3 py-2 text-sm text-stone-900 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:border-stone-900"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onAdaptLocal}
                className="min-h-[42px] px-4 py-2 text-xs font-medium text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Adaptar moniciones
              </button>

              <button
                type="button"
                onClick={onAdaptWithAi}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-xs font-medium text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-md transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiLoading ? 'Redactando...' : 'Redactar con IA'}</span>
              </button>
            </div>

            {aiError && (
              <div
                role="alert"
                className="p-3.5 border border-rose-200 bg-rose-50/70 text-rose-900 text-xs rounded-md leading-relaxed"
              >
                {aiError}
              </div>
            )}

            <div className="pt-4 border-t border-stone-200">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Nota de rúbrica pastoral
              </p>
              <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                {moniciones.rubricTip}
              </p>
            </div>
          </div>

          {/* Output Sheet Column */}
          <div className="lg:col-span-7 bg-[#FAFAF9] border border-stone-200 rounded-sm p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200">
              <div>
                <p className="text-xs text-stone-500">Contexto aplicado</p>
                <h2 className="font-serif text-2xl font-semibold text-stone-950">
                  {moniciones.occasion}
                </h2>
              </div>

              <button
                type="button"
                onClick={onCopyMoniciones}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-stone-800 bg-white border border-stone-300 hover:bg-stone-50 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {monicionesCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-800" />
                    <span>Copiadas</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar moniciones</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 space-y-6 divide-y divide-stone-200">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  1. Monición de Entrada
                </h3>
                <p className="mt-2 font-serif text-xl text-stone-900 leading-relaxed">
                  {moniciones.entrada}
                </p>
              </div>

              <div className="pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  2. Monición a las Lecturas
                </h3>
                <p className="mt-2 font-serif text-xl text-stone-900 leading-relaxed">
                  {moniciones.lecturas}
                </p>
              </div>

              <div className="pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  3. Monición al Evangelio
                </h3>
                <p className="mt-2 font-serif text-xl text-stone-900 leading-relaxed">
                  {moniciones.evangelio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
