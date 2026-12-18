import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Download, Sparkles } from 'lucide-react';
import type { LiturgicalDayInfo, MonicionesSet } from '../types/liturgy';
import {
  buildMonicionesPdfBlob,
  sanitizeFilenameSlug,
  triggerBlobDownload,
} from '../lib/downloadHelper';
import { CatholicEmblem, SectionEmblemHeader } from './CatholicEmblems';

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
  const [pdfDownloaded, setPdfDownloaded] = useState(false);

  const handleDownloadPdf = () => {
    const blob = buildMonicionesPdfBlob(day, moniciones);
    const filename = `${sanitizeFilenameSlug(`moniciones-${moniciones.occasion}-${day.date}`)}.pdf`;
    if (triggerBlobDownload(filename, blob)) {
      setPdfDownloaded(true);
      setTimeout(() => setPdfDownloaded(false), 1800);
    }
  };

  return (
    <section id="moniciones" className="py-10 sm:py-14">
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

        <div className="pb-8 border-b border-[#DFD5C3]">
          <SectionEmblemHeader
            symbol="amboScroll"
            kicker={`06 · Servicio del Ambón · ${day.formattedDate}`}
            title="Moniciones Diarias Adaptables"
            subtitle="Indica el motivo o carácter de la celebración (aniversario sacerdotal, solemnidad, fiesta importante, vocaciones o intención particular) para adaptar las moniciones de entrada, lecturas y Evangelio."
          />
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-5 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 self-start">
            <div>
              <label
                htmlFor="monicion-occasion-select"
                className="block text-xs font-semibold uppercase tracking-wider text-[#9E1C20] mb-1.5"
              >
                Motivo o tipo de celebración
              </label>
              <select
                id="monicion-occasion-select"
                value={occasion}
                onChange={(e) => onOccasionChange(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm text-[#1C1815] bg-[#F8F5EE] border border-[#D4C7B2] rounded-sm focus:outline-none focus:border-[#9E1C20]"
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
                className="block text-xs font-semibold uppercase tracking-wider text-[#9E1C20] mb-1.5"
              >
                Detalle específico (opcional)
              </label>
              <input
                id="monicion-custom-context"
                type="text"
                value={customContext}
                onChange={(e) => onCustomContextChange(e.target.value)}
                placeholder="Ej. 25 aniversario sacerdotal del P. José María, o Fiesta patronal"
                className="w-full min-h-[42px] px-3 py-2 text-sm text-[#1C1815] bg-[#F8F5EE] border border-[#D4C7B2] rounded-sm focus:outline-none focus:border-[#9E1C20]"
              />
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onAdaptLocal}
                className="min-h-[42px] px-4 py-2 text-xs font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Adaptar moniciones
              </button>

              <button
                type="button"
                onClick={onAdaptWithAi}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-xs font-medium text-[#1C1815] bg-[#F3EEE3] hover:bg-[#EAE1D0] border border-[#D4C7B2] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#9E1C20]" />
                <span>{aiLoading ? 'Redactando...' : 'Redactar con IA'}</span>
              </button>
            </div>

            {aiError && (
              <div
                role="alert"
                className="p-3.5 border border-[#9E1C20]/40 bg-[#F9EDED] text-[#7D1418] text-xs rounded-sm leading-relaxed"
              >
                {aiError}
              </div>
            )}

            <div className="pt-4 border-t border-[#DFD5C3]">
              <div className="flex items-center gap-2">
                <CatholicEmblem name="incenseThurible" className="w-6 h-6" />
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  Nota de rúbrica pastoral
                </p>
              </div>
              <p className="mt-1.5 text-sm text-[#5A5046] leading-relaxed">
                {moniciones.rubricTip}
              </p>
            </div>
          </div>

          {/* Output Sheet Column */}
          <div className="lg:col-span-7 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#9E1C20]/25">
              <div className="flex items-center gap-3">
                <CatholicEmblem name="openGospel" className="w-8 h-8" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9E1C20]">
                    Contexto aplicado
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#1C1815]">
                    {moniciones.occasion}
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onCopyMoniciones}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#1C1815] bg-[#F3EEE3] border border-[#D4C7B2] hover:bg-[#EAE1D0] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {monicionesCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2D5A36]" />
                      <span>Copiadas</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#9E1C20]" />
                      <span>Copiar moniciones</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {pdfDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>PDF descargado</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Descargar PDF</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-6 divide-y divide-[#DFD5C3]/80">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  1. Monición de Entrada
                </h3>
                <p className="mt-2 font-serif text-xl text-[#1C1815] leading-relaxed">
                  {moniciones.entrada}
                </p>
              </div>

              <div className="pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  2. Monición a las Lecturas
                </h3>
                <p className="mt-2 font-serif text-xl text-[#1C1815] leading-relaxed">
                  {moniciones.lecturas}
                </p>
              </div>

              <div className="pt-5">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  3. Monición al Evangelio
                </h3>
                <p className="mt-2 font-serif text-xl text-[#1C1815] leading-relaxed">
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
