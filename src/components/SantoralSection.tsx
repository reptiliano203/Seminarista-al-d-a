import React from 'react';
import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';
import type { EuchologySet, LiturgicalDayInfo, SaintEntry } from '../types/liturgy';
import { SafeImage } from './SafeImage';
import { CatholicEmblem, SectionEmblemHeader } from './CatholicEmblems';

interface SantoralSectionProps {
  day: LiturgicalDayInfo;
  selectedDate: string;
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
  const featuredSaintWithImage = saints.find((s) => Boolean(s.imageUrl));
  const fallbackImg = '/images/saint_manuscript_art_1797355527177.jpg';
  const sidebarImageSrc = featuredSaintWithImage?.imageUrl || fallbackImg;
  const sidebarImageAlt =
    featuredSaintWithImage?.imageCaption ||
    (featuredSaintWithImage
      ? `Iconografía de ${featuredSaintWithImage.name}`
      : 'Códice litúrgico del Martirologio Romano');

  return (
    <section id="santoral" className="py-10 sm:py-14">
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
            symbol="palmMartyr"
            kicker={`03 · Martirologio Romano y Calendario CEM · ${day.formattedDate}`}
            title="Santoral del Día"
            subtitle={`Memoria litúrgica, biografía, patronazgos y enseñanza espiritual de los santos y beatos conmemorados el ${day.formattedDate}.`}
          />
        </div>

        {/* Sync status & external verification bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 py-3 px-4 bg-[#F3EEE3] border border-[#DFD5C3] rounded-sm text-xs text-[#5A5046]">
          <div className="flex flex-wrap items-center gap-2">
            {loading ? (
              <span className="font-medium text-[#1C1815]">
                Consultando santoral del {day.formattedDate} en Vatican News y Calendario CEM...
              </span>
            ) : syncError ? (
              <span className="text-[#9E1C20]">{syncError}</span>
            ) : isLiveSynced ? (
              <span>
                <span className="font-semibold text-[#1C1815]">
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
                className="inline-flex items-center gap-1.5 font-medium text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#9E1C20] ${loading ? 'animate-spin' : ''}`} />
                <span>Actualizar</span>
              </button>
            )}
            {safePageSourceUrl && (
              <a
                href={safePageSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4"
              >
                <span>Ver en Vatican News</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Saints Biographies Column */}
          <div className="lg:col-span-8 space-y-8 divide-y divide-[#DFD5C3]/80 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
            {loading && !isLiveSynced ? (
              <div className="py-10 space-y-6" aria-busy="true">
                <div className="h-5 w-48 bg-[#EAE1D0] rounded animate-pulse" />
                <div className="h-8 w-80 bg-[#EAE1D0] rounded animate-pulse" />
                <div className="space-y-2">
                  <div className="h-4 w-full bg-[#F3EEE3] rounded animate-pulse" />
                  <div className="h-4 w-11/12 bg-[#F3EEE3] rounded animate-pulse" />
                  <div className="h-4 w-4/5 bg-[#F3EEE3] rounded animate-pulse" />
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
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5A5046]">
                          <span className="font-semibold text-[#9E1C20]">{saint.rankLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{saint.century}</span>
                          {saint.isMexicanOrCEM && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#9E1C20]">
                                Calendario propio CEM (México)
                              </span>
                            </>
                          )}
                        </div>

                        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C1815]">
                          {saint.name}
                        </h2>
                        <p className="mt-1 text-sm font-medium text-[#5A5046]">{saint.title}</p>
                      </div>
                      <CatholicEmblem
                        name={saint.isMexicanOrCEM ? 'guadalupeRose' : 'palmMartyr'}
                        className="w-8 h-8 hidden sm:block mt-1"
                      />
                    </div>

                    <div className="mt-4 space-y-3 max-w-prose">
                      {paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx} className="text-base text-[#1C1815] leading-relaxed">
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {saint.spiritualQuote && (
                      <blockquote className="mt-5 py-3 border-t border-b border-[#DFD5C3] font-serif italic text-lg text-[#1C1815] leading-relaxed max-w-prose">
                        {saint.spiritualQuote}
                      </blockquote>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A5046]">
                      {saint.patronage && (
                        <p>
                          <span className="font-semibold text-[#9E1C20]">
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
                          className="inline-flex items-center gap-1 font-medium text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4 shrink-0"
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

          {/* Dynamic Saint Image + CEM Memorial Euchology Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#DFD5C3] border-t-2 border-t-[#9E1C20] bg-[#FCFBF7] rounded-sm p-6">
              <div className="overflow-hidden border border-[#DFD5C3] bg-[#F3EEE3] rounded-sm">
                <SafeImage
                  key={`${selectedDate}-${sidebarImageSrc}`}
                  src={sidebarImageSrc}
                  fallbackSrc={fallbackImg}
                  alt={sidebarImageAlt}
                  className="w-full h-72 object-cover"
                  fallbackTitle={featuredSaintWithImage?.name || 'Martirologio Romano'}
                />
              </div>
              <p className="mt-2.5 italic text-xs text-[#5A5046] leading-relaxed">
                {featuredSaintWithImage
                  ? `Imagen del día — ${featuredSaintWithImage.imageCaption || featuredSaintWithImage.name}`
                  : 'Códice litúrgico del Martirologio y memoria de los santos.'}
              </p>

              <div className="mt-6 pt-5 border-t border-[#DFD5C3] space-y-3">
                <div className="flex items-center gap-2">
                  <CatholicEmblem name="trefoilCross" className="w-6 h-6" />
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    Conmemoración en la Liturgia (CEM)
                  </p>
                </div>
                <p className="text-sm text-[#5A5046] leading-relaxed">{day.cemNote}</p>
                <div className="pt-3 border-t border-[#DFD5C3]/80">
                  <p className="text-xs font-semibold text-[#9E1C20]">
                    Oración Colecta sugerida
                  </p>
                  <p className="mt-1 text-sm text-[#1C1815] leading-relaxed">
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
