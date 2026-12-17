import React from 'react';
import {
  Calendar,
  Check,
  Copy,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';
import type {
  CelebrationRank,
  JaculatoriaOption,
  LiturgicalColor,
  LiturgicalDayInfo,
  SacredArtwork,
} from '../types/liturgy';
import { SafeImage } from './SafeImage';

interface LiturgicalHeroProps {
  day: LiturgicalDayInfo;
  artwork: SacredArtwork;
  selectedDate: string;
  selectedRank: CelebrationRank;
  selectedColor: LiturgicalColor;
  activeJaculatoria: JaculatoriaOption;
  jaculatoriaCopied: boolean;
  onDateChange: (newDate: string) => void;
  onRankChange: (newRank: CelebrationRank) => void;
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

const RANK_LABELS: Record<CelebrationRank, string> = {
  solemnidad: 'Solemnidad',
  fiesta: 'Fiesta',
  memoria_obligatoria: 'Memoria obligatoria',
  memoria_libre: 'Memoria libre',
  feria: 'Feria',
};

const COLOR_TEXT_ACCENT: Record<LiturgicalColor, string> = {
  Blanco: 'text-amber-800',
  Rojo: 'text-rose-900',
  Verde: 'text-emerald-900',
  Morado: 'text-violet-900',
  Rosa: 'text-pink-900',
};

export const LiturgicalHero: React.FC<LiturgicalHeroProps> = ({
  day,
  artwork,
  selectedDate,
  selectedRank,
  selectedColor,
  activeJaculatoria,
  jaculatoriaCopied,
  onDateChange,
  onRankChange,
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
    <section id="inicio" className="bg-white">
      {/* Top Operational Selector Bar placed first at the very top */}
      <div className="bg-[#FAFAF9] border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3">
              <label
                htmlFor="liturgy-date-input"
                className="block text-xs font-medium text-stone-600 mb-1.5"
              >
                Elegir día litúrgico
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="liturgy-date-input"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => onDateChange(e.target.value)}
                  className="w-full min-h-[42px] pl-9 pr-3 py-2 text-sm text-stone-900 bg-white border border-stone-300 rounded-md tabular-nums focus:outline-none focus:border-stone-900"
                />
              </div>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="liturgy-rank-select"
                className="block text-xs font-medium text-stone-600 mb-1.5"
              >
                Grado de celebración
              </label>
              <select
                id="liturgy-rank-select"
                value={selectedRank}
                onChange={(e) => onRankChange(e.target.value as CelebrationRank)}
                className="w-full min-h-[42px] px-3 py-2 text-sm text-stone-900 bg-white border border-stone-300 rounded-md focus:outline-none focus:border-stone-900"
              >
                {Object.entries(RANK_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  const now = new Date();
                  const y = now.getFullYear();
                  const m = String(now.getMonth() + 1).padStart(2, '0');
                  const d = String(now.getDate()).padStart(2, '0');
                  onDateChange(`${y}-${m}-${d}`);
                }}
                className="min-h-[42px] px-4 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-300 hover:bg-stone-100 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Hoy
              </button>
            </div>

            <div className="md:col-span-4 flex md:justify-end">
              <button
                type="button"
                onClick={onConsultLiveLiturgy}
                disabled={liveLiturgyLoading}
                className="w-full md:w-auto min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-stone-900 bg-white hover:bg-stone-100 border border-stone-300 rounded-md transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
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
          </div>

          {liveLiturgyError && (
            <div
              role="alert"
              className="mt-4 p-4 border border-rose-200 bg-rose-50/70 text-rose-900 text-sm rounded-md"
            >
              {liveLiturgyError}
            </div>
          )}

          {liveLiturgySummary && (
            <div className="mt-5 p-6 border border-stone-200 bg-white rounded-md">
              <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-3">
                <h2 className="font-serif text-xl font-semibold text-stone-900">
                  Síntesis en vivo de fuentes oficiales ({day.date})
                </h2>
                <span className="text-xs text-stone-500">Consulta con búsqueda web</span>
              </div>
              <div className="mt-3 text-sm text-stone-700 leading-relaxed whitespace-pre-line">
                {liveLiturgySummary}
              </div>
              {liveLiturgySources.length > 0 && (
                <div className="mt-4 pt-3 border-t border-stone-200 flex flex-wrap gap-4">
                  {liveLiturgySources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4"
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
      </div>

      {/* General Day Overview Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col justify-start">
            <div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium uppercase tracking-widest text-stone-500">
                <span className="tabular-nums">{day.formattedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{day.weekLabel}</span>
                <span aria-hidden="true">·</span>
                <span className={COLOR_TEXT_ACCENT[selectedColor]}>
                  Color litúrgico: {selectedColor}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Ciclo {day.cycleSunday} / {day.cycleWeekday}
                </span>
              </div>

              <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-950 leading-[1.08] [text-wrap:balance] max-w-2xl">
                {day.celebrationTitle}
              </h1>

              <p className="mt-4 text-base text-stone-600 leading-relaxed max-w-2xl">
                {day.cemNote}
              </p>
            </div>

            {/* Jaculatoria del Día spotlight */}
            <div className="mt-8 pt-6 border-t border-stone-200">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  Jaculatoria del día · {activeJaculatoria.moment}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onCycleJaculatoria}
                    className="text-xs font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4 cursor-pointer py-1 whitespace-nowrap shrink-0"
                  >
                    Otra jaculatoria
                  </button>
                  <button
                    type="button"
                    onClick={onCopyJaculatoria}
                    aria-label="Copiar jaculatoria del día"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-800 hover:text-stone-950 border border-stone-300 px-3 py-1.5 rounded-md hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {jaculatoriaCopied ? (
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
              <p className="mt-2 font-serif italic text-xl sm:text-2xl text-stone-900 leading-snug">
                «{activeJaculatoria.text}»
              </p>
              <p className="mt-1.5 text-xs text-stone-500">
                {activeJaculatoria.euchologySource}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <figure className="border border-stone-200 bg-[#FAFAF9] rounded-sm p-3 sm:p-4">
              <div className="aspect-[3/4] w-full overflow-hidden border border-stone-200 bg-stone-100 rounded-sm">
                <SafeImage
                  key={artwork.id}
                  src={artwork.imagePath}
                  fallbackSrc={artwork.fallbackImagePath}
                  alt={artwork.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={artwork.title}
                />
              </div>

              <figcaption className="mt-3 pt-3 border-t border-stone-200 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-serif text-lg font-semibold text-stone-950 leading-snug">
                    {artwork.title}
                  </p>
                  {onNextArtwork && (
                    <button
                      type="button"
                      onClick={onNextArtwork}
                      disabled={artworkLoading}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4 cursor-pointer py-1 whitespace-nowrap shrink-0 disabled:opacity-60"
                    >
                      <RefreshCw className={`w-3 h-3 ${artworkLoading ? 'animate-spin' : ''}`} />
                      <span>{artworkLoading ? 'Buscando...' : 'Otra obra'}</span>
                    </button>
                  )}
                </div>

                {(artwork.artist || artwork.museumOrSource || artwork.yearOrPeriod) && (
                  <p className="text-xs text-stone-500 leading-snug">
                    {[artwork.artist, artwork.yearOrPeriod, artwork.museumOrSource]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}

                <dl className="grid grid-cols-1 gap-y-1 text-xs text-stone-600">
                  <div>
                    <dt className="inline font-semibold text-stone-800">Estilo y técnica: </dt>
                    <dd className="inline">{artwork.styleAndTechnique}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-stone-800">Iconografía: </dt>
                    <dd className="inline">{artwork.iconography}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-stone-800">Sentido litúrgico: </dt>
                    <dd className="inline">{artwork.liturgicalMeaning}</dd>
                  </div>
                </dl>

                {artwork.sourceUrl && (
                  <div className="pt-1">
                    <a
                      href={artwork.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4"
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
