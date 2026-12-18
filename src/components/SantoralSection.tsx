import React from 'react';
import { ArrowLeft, Calendar, ExternalLink, RefreshCw } from 'lucide-react';
import type { EuchologySet, LiturgicalDayInfo, SaintEntry } from '../types/liturgy';
import { SafeImage } from './SafeImage';

interface SantoralSectionProps {
  day: LiturgicalDayInfo;
  selectedDate: string;
  onDateChange: (date: string) => void;
  saints: SaintEntry[];
  euchology: EuchologySet;
  loading?: boolean;
  syncError?: string | null;
  sourceUrl?: string;
  isLiveSynced?: boolean;
  onRefreshSantoral?: () => void;
  onBackHome: () => void;
}

function getSafeExternalUrl(url: string | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export const SantoralSection: React.FC<SantoralSectionProps> = ({
  day,
  selectedDate,
  onDateChange,
  saints,
  euchology,
  loading = false,
  syncError = null,
  sourceUrl,
  isLiveSynced = false,
  onRefreshSantoral,
  onBackHome,
}) => {
  const safePageSourceUrl = getSafeExternalUrl(sourceUrl);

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
              Memoria litúrgica, biografía, patronazgos y enseñanza espiritual de los santos y beatos conmemorados el {day.formattedDate}.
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

        {/* Sync status & external verification bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 py-3 px-4 bg-stone-50 border border-stone-200 rounded-sm text-xs text-stone-600">
          <div className="flex flex-wrap items-center gap-2">
            {loading ? (
              <span className="font-medium text-stone-800">
                Consultando santoral del {day.formattedDate} en Vatican News y Calendario CEM...
              </span>
            ) : syncError ? (
              <span className="text-amber-800">{syncError}</span>
            ) : isLiveSynced ? (
              <span>
                <span className="font-semibold text-stone-900">
                  Sincronizado con el Martirologio Romano
                </span>{' '}
                · {saints.length} {saints.length === 1 ? 'conmemoración' : 'conmemoraciones'} para el {day.formattedDate}.
              </span>
            ) : (
              <span>
                Santoral curado para el {day.formattedDate}.
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            {onRefreshSantoral && (
              <button
                type="button"
                onClick={onRefreshSantoral}
                disabled={loading}
                className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Actualizar</span>
              </button>
            )}
            {safePageSourceUrl && (
              <a
                href={safePageSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4"
              >
                <span>Ver en Vatican News</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Saints Biographies Column */}
          <div className="lg:col-span-8 space-y-8 divide-y divide-stone-200">
            {loading && !isLiveSynced ? (
              <div className="py-10 space-y-6" aria-busy="true">
                <div className="h-5 w-48 bg-stone-200 rounded animate-pulse" />
                <div className="h-8 w-80 bg-stone-200 rounded animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-full bg-stone-100 rounded animate-pulse" />
                  <div className="h-4 w-11/12 bg-stone-100 rounded animate-pulse" />
                  <div className="h-4 w-4/5 bg-stone-100 rounded animate-pulse" />
                </div>
              </div>
            ) : (
              saints.map((saint) => {
                const paragraphs =
                  saint.biographyParagraphs && saint.biographyParagraphs.length > 0
                    ? saint.biographyParagraphs
                    : [saint.biography];
                const safeSaintUrl = getSafeExternalUrl(saint.sourceUrl);

                return (
                  <article key={`${selectedDate}-${saint.name}`} className="pt-8 first:pt-0">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
                      <span className="font-semibold text-stone-800">{saint.rankLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{saint.century}</span>
                      {saint.isMexicanOrCEM && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-stone-900">
                            Calendario propio CEM (México)
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="mt-2 font-serif text-3xl font-semibold text-stone-950">
                      {saint.name}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-stone-600">{saint.title}</p>

                    <div className="mt-4 space-y-3 max-w-prose">
                      {paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx} className="text-base text-stone-800 leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {saint.spiritualQuote && (
                      <blockquote className="mt-5 py-3 border-t border-b border-stone-200 font-serif italic text-xl text-stone-900 leading-relaxed max-w-prose">
                        {saint.spiritualQuote}
                      </blockquote>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500">
                      {saint.patronage && (
                        <p>
                          <span className="font-semibold text-stone-700">
                            Patronazgo e intercesión:
                          </span>{' '}
                          {saint.patronage}
                        </p>
                      )}
                      {safeSaintUrl && (
                        <a
                          href={safeSaintUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4 shrink-0"
                        >
                          <span>Ficha en {saint.sourceName || 'Vatican News'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })
            )}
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
                <p className="text-sm text-stone-700 leading-relaxed">{day.cemNote}</p>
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
