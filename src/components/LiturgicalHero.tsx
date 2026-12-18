import React from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import type {
  JaculatoriaOption,
  LiturgicalColor,
  LiturgicalDayInfo,
  SacredArtwork,
} from '../types/liturgy';
import { SafeImage } from './SafeImage';
import { CatholicEmblem } from './CatholicEmblems';

interface LiturgicalHeroProps {
  day: LiturgicalDayInfo;
  artwork: SacredArtwork;
  selectedColor: LiturgicalColor;
  activeJaculatoria: JaculatoriaOption;
  jaculatoriaCopied: boolean;
  onCycleJaculatoria: () => void;
  onCopyJaculatoria: () => void;
  onConsultLiveLiturgy: () => void;
  liveLiturgyLoading: boolean;
  liveLiturgySummary: string | null;
  liveLiturgySources: Array<{ url: string; title?: string }>;
  liveLiturgyError: string | null;
  artworkLoading?: boolean;
  onNextArtwork?: () => void;
}

const COLOR_TEXT_ACCENT: Record<LiturgicalColor, string> = {
  Blanco: 'text-[#8C6D23]',
  Rojo: 'text-[#9E1C20]',
  Verde: 'text-[#2D5A36]',
  Morado: 'text-[#5A2D6A]',
  Rosa: 'text-[#9B3B5A]',
};

export const LiturgicalHero: React.FC<LiturgicalHeroProps> = ({
  day,
  artwork,
  selectedColor,
  activeJaculatoria,
  jaculatoriaCopied,
  onCycleJaculatoria,
  onCopyJaculatoria,
  onConsultLiveLiturgy,
  liveLiturgyLoading,
  liveLiturgySummary,
  liveLiturgySources,
  liveLiturgyError,
  artworkLoading = false,
  onNextArtwork,
}) => {
  return (
    <section id="inicio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Ritual Folio Card */}
          <div className="lg:col-span-7 flex flex-col justify-start space-y-6">
            <div className="bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 sm:p-10">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#9E1C20]/25">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-widest text-[#5A5046]">
                  <span className="tabular-nums text-[#9E1C20]">{day.formattedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{day.weekLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className={COLOR_TEXT_ACCENT[selectedColor]}>
                    Color {selectedColor}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Ciclo {day.cycleSunday} / {day.cycleWeekday}
                  </span>
                </div>
                <CatholicEmblem name="chiRho" className="w-9 h-9 hidden sm:block" />
              </div>

              <h1 className="mt-6 font-serif text-3xl sm:text-5xl font-semibold text-[#1C1815] leading-[1.12] [text-wrap:balance] max-w-2xl">
                {day.celebrationTitle}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#5A5046] leading-relaxed max-w-2xl">
                {day.cemNote}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onConsultLiveLiturgy}
                  disabled={liveLiturgyLoading}
                  className="min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${liveLiturgyLoading ? 'animate-spin' : ''}`}
                  />
                  <span>
                    {liveLiturgyLoading
                      ? 'Consultando fuentes...'
                      : 'Consultar liturgia en vivo'}
                  </span>
                </button>
              </div>

              {/* Jaculatoria del Día spotlight */}
              <div className="mt-8 pt-6 border-t border-[#DFD5C3]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <CatholicEmblem name="sacredHeart" className="w-7 h-7" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Jaculatoria del día · {activeJaculatoria.moment}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={onCycleJaculatoria}
                      className="text-xs font-medium text-[#5A5046] hover:text-[#9E1C20] underline underline-offset-4 cursor-pointer py-1 whitespace-nowrap shrink-0"
                    >
                      Otra jaculatoria
                    </button>
                    <button
                      type="button"
                      onClick={onCopyJaculatoria}
                      aria-label="Copiar jaculatoria del día"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1815] border border-[#D4C7B2] bg-[#F3EEE3] px-3 py-1.5 rounded-sm hover:bg-[#EAE1D0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {jaculatoriaCopied ? (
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
                <p className="mt-3 font-serif italic text-2xl sm:text-[1.65rem] text-[#1C1815] leading-snug">
                  «{activeJaculatoria.text}»
                </p>
                <p className="mt-2 text-xs text-[#5A5046]">
                  {activeJaculatoria.euchologySource}
                </p>
              </div>
            </div>

            {liveLiturgyError && (
              <div
                role="alert"
                className="p-4 border border-[#9E1C20]/40 bg-[#9E1C20]/8 text-[#7D1418] text-sm rounded-sm"
              >
                {liveLiturgyError}
              </div>
            )}

            {liveLiturgySummary && (
              <div className="p-6 sm:p-8 border border-[#DFD5C3] bg-[#FCFBF7] rounded-sm">
                <div className="flex items-center justify-between gap-4 border-b border-[#9E1C20]/25 pb-3">
                  <div className="flex items-center gap-2.5">
                    <CatholicEmblem name="openGospel" className="w-7 h-7" />
                    <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#9E1C20]">
                      Síntesis en vivo de fuentes oficiales ({day.date})
                    </h2>
                  </div>
                  <span className="text-xs text-[#5A5046]">Consulta verificada</span>
                </div>
                <div className="mt-4 text-sm sm:text-base text-[#1C1815] leading-relaxed whitespace-pre-line">
                  {liveLiturgySummary}
                </div>
                {liveLiturgySources.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-[#DFD5C3] flex flex-wrap gap-4">
                    {liveLiturgySources.map((src) => (
                      <a
                        key={src.url}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#9E1C20] hover:text-[#7D1418] underline underline-offset-4"
                      >
                        <span>{src.title || src.url}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Sacred Art Folio */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="border border-[#DFD5C3] bg-[#FCFBF7] rounded-sm p-3 sm:p-4">
              <div className="aspect-[3/4] w-full overflow-hidden border border-[#DFD5C3] bg-[#F3EEE3] rounded-sm">
                <SafeImage
                  key={artwork.id}
                  src={artwork.imagePath}
                  fallbackSrc={artwork.fallbackImagePath}
                  alt={artwork.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={artwork.title}
                />
              </div>

              <figcaption className="mt-3 pt-3 border-t border-[#DFD5C3] space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CatholicEmblem name="trefoilCross" className="w-6 h-6 mt-0.5" />
                    <p className="font-serif text-xl font-semibold text-[#1C1815] leading-snug">
                      {artwork.title}
                    </p>
                  </div>
                  {onNextArtwork && (
                    <button
                      type="button"
                      onClick={onNextArtwork}
                      disabled={artworkLoading}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E1C20] hover:text-[#7D1418] underline underline-offset-4 cursor-pointer py-1 whitespace-nowrap shrink-0 disabled:opacity-60"
                    >
                      <RefreshCw className={`w-3 h-3 ${artworkLoading ? 'animate-spin' : ''}`} />
                      <span>{artworkLoading ? 'Buscando...' : 'Otra obra'}</span>
                    </button>
                  )}
                </div>

                {(artwork.artist || artwork.museumOrSource || artwork.yearOrPeriod) && (
                  <p className="text-xs text-[#5A5046] leading-snug">
                    {[artwork.artist, artwork.yearOrPeriod, artwork.museumOrSource]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}

                <dl className="grid grid-cols-1 gap-y-1 text-xs sm:text-sm text-[#5A5046]">
                  <div>
                    <dt className="inline font-semibold text-[#9E1C20]">Estilo y técnica: </dt>
                    <dd className="inline">{artwork.styleAndTechnique}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#9E1C20]">Iconografía: </dt>
                    <dd className="inline">{artwork.iconography}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-[#9E1C20]">Sentido litúrgico: </dt>
                    <dd className="inline">{artwork.liturgicalMeaning}</dd>
                  </div>
                </dl>

                {artwork.sourceUrl && (
                  <div className="pt-1">
                    <a
                      href={artwork.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#9E1C20] hover:text-[#7D1418] underline underline-offset-4"
                    >
                      <span>Ver ficha en museo / fuente</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
