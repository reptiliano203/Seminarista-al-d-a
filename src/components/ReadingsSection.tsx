import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';
import type {
  DailyReadings,
  EuchologySet,
  LiturgicalDayInfo,
  ReadingsSourceId,
} from '../types/liturgy';
import { buildReadingsSourcesForDate } from '../lib/liturgyEngine';
import { CatholicEmblem, SectionEmblemHeader } from './CatholicEmblems';

interface ReadingsSectionProps {
  day: LiturgicalDayInfo;
  readingsVariant: 'feria' | 'propio_santo';
  onVariantChange: (variant: 'feria' | 'propio_santo') => void;
  selectedSourceId: ReadingsSourceId;
  onSourceChange: (sourceId: ReadingsSourceId) => void;
  readings: DailyReadings;
  euchology: EuchologySet;
  syncLoading?: boolean;
  syncError?: string | null;
  onRefreshSourceReadings?: () => void;
  onBackHome: () => void;
}

export const ReadingsSection: React.FC<ReadingsSectionProps> = ({
  day,
  readingsVariant,
  onVariantChange,
  selectedSourceId,
  onSourceChange,
  readings,
  euchology,
  syncLoading = false,
  syncError = null,
  onRefreshSourceReadings,
  onBackHome,
}) => {
  const sources = buildReadingsSourcesForDate(day.date);
  const activeSource = sources.find((s) => s.id === selectedSourceId) ?? sources[0];

  const [includePrimera, setIncludePrimera] = useState(true);
  const [includeSalmo, setIncludeSalmo] = useState(true);
  const [includeSegunda, setIncludeSegunda] = useState(true);
  const [includeEvangelio, setIncludeEvangelio] = useState(true);

  const [sourceLoading, setSourceLoading] = useState(false);
  const [sourceSummary, setSourceSummary] = useState<string | null>(null);
  const [sourceCitations, setSourceCitations] = useState<
    Array<{ url: string; title?: string }>
  >([]);
  const [sourceError, setSourceError] = useState<string | null>(null);

  const handleConsultSelectedSource = async () => {
    setSourceLoading(true);
    setSourceError(null);
    setSourceSummary(null);
    setSourceCitations([]);
    try {
      const res = await fetch('/api/readings/source', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: day.date,
          sourceName: activeSource.name,
          sourceUrl: activeSource.url,
          celebrationTitle: day.celebrationTitle,
          readingCitations: `${readings.primeraLectura.citation}, ${readings.salmoResponsorial.citation}, ${readings.evangelio.citation}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSourceError(
          data.error || `No se pudo consultar ${activeSource.name} en vivo.`
        );
      } else {
        setSourceSummary(data.summary || '');
        setSourceCitations(Array.isArray(data.sources) ? data.sources : []);
      }
    } catch {
      setSourceError('Error de conexión al consultar la fuente seleccionada.');
    } finally {
      setSourceLoading(false);
    }
  };

  return (
    <section id="lecturas" className="py-10 sm:py-14">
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

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DFD5C3]">
          <SectionEmblemHeader
            symbol="openGospel"
            kicker={`02 · Mesa de la Palabra · ${day.formattedDate}`}
            title="Lecturas del Día"
            subtitle="Escoge la fuente oficial de consulta, la opción del Leccionario (feria o propio) y las lecturas a proclamar junto con la eucología sugerida de la CEM."
          />

          <div
            role="tablist"
            aria-label="Opción litúrgica de lecturas"
            className="flex items-center gap-1 p-1 bg-[#EFE9DC] border border-[#DFD5C3] rounded-sm self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={readingsVariant === 'feria'}
              onClick={() => onVariantChange('feria')}
              className={`px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                readingsVariant === 'feria'
                  ? 'bg-[#FCFBF7] text-[#9E1C20] border border-[#D4C7B2] font-semibold'
                  : 'text-[#5A5046] hover:text-[#1C1815]'
              }`}
            >
              Lecturas de la Feria
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={readingsVariant === 'propio_santo'}
              onClick={() => onVariantChange('propio_santo')}
              className={`px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                readingsVariant === 'propio_santo'
                  ? 'bg-[#FCFBF7] text-[#9E1C20] border border-[#D4C7B2] font-semibold'
                  : 'text-[#5A5046] hover:text-[#1C1815]'
              }`}
            >
              Propio / Común de Santos
            </button>
          </div>
        </div>

        {/* Source Picker (3 Exact Sources from User) */}
        <div className="mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
              Escoger fuente de las lecturas
            </h2>
            <span className="text-xs text-[#5A5046]">
              Fuente activa: <strong className="text-[#9E1C20]">{activeSource.name}</strong>
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Fuentes oficiales de lecturas"
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {sources.map((src) => {
              const isSelected = src.id === activeSource.id;
              return (
                <div
                  key={src.id}
                  className={`p-4 rounded-sm border transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#9E1C20] bg-[#FCFBF7] shadow-xs'
                      : 'border-[#DFD5C3] bg-[#F8F5EE] hover:border-[#9E1C20]/60'
                  }`}
                >
                  <div>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        onSourceChange(src.id);
                        setSourceSummary(null);
                        setSourceError(null);
                      }}
                      className="text-left w-full cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-lg font-semibold text-[#1C1815]">
                          {src.name}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            isSelected ? 'text-[#9E1C20] underline underline-offset-4' : 'text-[#5A5046]'
                          }`}
                        >
                          {isSelected ? 'Seleccionada' : 'Elegir'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5A5046]">{src.scope}</p>
                    </button>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[#DFD5C3] flex items-center justify-between gap-2">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4"
                    >
                      <span>Abrir portal oficial</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Source Banner + Live Lookup + Individual Reading Selector */}
          <div className="mt-4 p-4 bg-[#F3EEE3] border border-[#DFD5C3] rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs text-[#5A5046] leading-relaxed max-w-3xl">
                <span className="font-semibold text-[#1C1815]">{activeSource.name}: </span>
                {activeSource.editorialFocus}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs text-[#5A5046]">
                <span className="font-semibold uppercase tracking-widest text-[#9E1C20]">
                  Mostrar lecturas:
                </span>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includePrimera}
                    onChange={(e) => setIncludePrimera(e.target.checked)}
                    className="accent-[#9E1C20]"
                  />
                  <span>Primera Lectura</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSalmo}
                    onChange={(e) => setIncludeSalmo(e.target.checked)}
                    className="accent-[#9E1C20]"
                  />
                  <span>Salmo Responsorial</span>
                </label>
                {readings.segundaLectura && (
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeSegunda}
                      onChange={(e) => setIncludeSegunda(e.target.checked)}
                      className="accent-[#9E1C20]"
                    />
                    <span>Segunda Lectura</span>
                  </label>
                )}
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeEvangelio}
                    onChange={(e) => setIncludeEvangelio(e.target.checked)}
                    className="accent-[#9E1C20]"
                  />
                  <span>Evangelio</span>
                </label>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {onRefreshSourceReadings && readingsVariant === 'feria' && (
                <button
                  type="button"
                  onClick={onRefreshSourceReadings}
                  disabled={syncLoading}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-medium text-[#1C1815] bg-[#FCFBF7] hover:bg-[#EAE1D0] border border-[#D4C7B2] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#9E1C20] ${syncLoading ? 'animate-spin' : ''}`} />
                  <span>
                    {syncLoading ? 'Sincronizando lecturas...' : 'Sincronizar de fuente'}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={handleConsultSelectedSource}
                disabled={sourceLoading}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${sourceLoading ? 'animate-spin' : ''}`} />
                <span>
                  {sourceLoading ? 'Consultando fuente...' : 'Síntesis exegética (IA)'}
                </span>
              </button>
            </div>
          </div>

          {syncError && (
            <div
              role="status"
              className="mt-3 px-4 py-2.5 border border-[#B88C32]/50 bg-[#FBF6EA] text-[#5C4415] text-xs rounded-sm"
            >
              {syncError}
            </div>
          )}

          {readings.sourceSyncNote && !syncError && (
            <div className="mt-3 px-4 py-2.5 border border-[#DFD5C3] bg-[#FCFBF7] text-[#5A5046] text-xs rounded-sm flex flex-wrap items-center justify-between gap-2">
              <span>{readings.sourceSyncNote}</span>
              {readings.sourceUrl && (
                <a
                  href={readings.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#9E1C20] hover:underline underline-offset-4"
                >
                  <span>Fuente verificada</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}

          {sourceError && (
            <div
              role="alert"
              className="mt-4 p-4 border border-[#9E1C20]/40 bg-[#F9EDED] text-[#7D1418] text-sm rounded-sm"
            >
              {sourceError}
            </div>
          )}

          {sourceSummary && (
            <div className="mt-4 p-5 border border-[#DFD5C3] bg-[#FCFBF7] rounded-sm">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#DFD5C3]">
                <h3 className="font-serif text-xl font-semibold text-[#1C1815]">
                  Consulta en vivo — {activeSource.name}
                </h3>
                <span className="text-xs font-medium text-[#9E1C20]">{day.date}</span>
              </div>
              <div className="mt-3 text-sm text-[#1C1815] leading-relaxed whitespace-pre-line">
                {sourceSummary}
              </div>
              {sourceCitations.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[#DFD5C3] flex flex-wrap gap-4">
                  {sourceCitations.map((c) => (
                    <a
                      key={c.url}
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#9E1C20] hover:underline underline-offset-4"
                    >
                      <span>{c.title || c.url}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Main 2-column Readings + CEM Euchology Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Complete Daily Readings Column */}
          <div className="lg:col-span-7 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 sm:p-10">
            <p className="text-xs font-medium text-[#9E1C20] pb-4 border-b border-[#9E1C20]/25">
              {readings.optionLabel} · Fuente seleccionada: {readings.sourceName || activeSource.name}
            </p>

            <div className="mt-6 space-y-8 divide-y divide-[#DFD5C3]/80">
              {includePrimera && (
                <article>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CatholicEmblem name="ichthys" className="w-6 h-6" />
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                        {readings.primeraLectura.label}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#5A5046] tabular-nums">
                      {readings.primeraLectura.citation}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1C1815]">
                    {readings.primeraLectura.title}
                  </h2>
                  <div className="mt-4 space-y-3 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                    {readings.primeraLectura.paragraphs.map((p, idx) => (
                      <p key={`pl-${idx}`}>{p}</p>
                    ))}
                  </div>
                </article>
              )}

              {includeSalmo && (
                <article className={includePrimera ? 'pt-6' : ''}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CatholicEmblem name="psalmHarp" className="w-6 h-6" />
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                        {readings.salmoResponsorial.label}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#5A5046] tabular-nums">
                      {readings.salmoResponsorial.citation}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-xl font-semibold text-[#1C1815]">
                    {readings.salmoResponsorial.title}
                  </h2>
                  {readings.salmoResponsorial.response && (
                    <p className="mt-3 px-4 py-2.5 bg-[#F3EEE3] border border-[#DFD5C3] rounded-sm font-serif italic text-lg text-[#1C1815]">
                      <span className="not-italic font-semibold text-[#9E1C20] mr-1.5">R/.</span>
                      {readings.salmoResponsorial.response}
                    </p>
                  )}
                  {readings.salmoResponsorial.stanzas && readings.salmoResponsorial.stanzas.length > 0 ? (
                    <div className="mt-4 space-y-4 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                      {readings.salmoResponsorial.stanzas.map((stanza, idx) => (
                        <p key={`sr-stanza-${idx}`} className="whitespace-pre-line">
                          {stanza}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-3 space-y-3 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                      {readings.salmoResponsorial.paragraphs.map((p, idx) => (
                        <p key={`sr-p-${idx}`}>{p}</p>
                      ))}
                    </div>
                  )}
                </article>
              )}

              {readings.segundaLectura && includeSegunda && (
                <article className="pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      {readings.segundaLectura.label}
                    </span>
                    <span className="font-mono text-xs text-[#5A5046] tabular-nums">
                      {readings.segundaLectura.citation}
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1C1815]">
                    {readings.segundaLectura.title}
                  </h2>
                  <div className="mt-4 space-y-3 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                    {readings.segundaLectura.paragraphs.map((p, idx) => (
                      <p key={`sl-${idx}`}>{p}</p>
                    ))}
                  </div>
                </article>
              )}

              {includeEvangelio && (
                <>
                  <article className="pt-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Aclamación antes del Evangelio
                    </p>
                    <p className="mt-2 font-serif italic text-lg text-[#1C1815]">
                      {readings.aclamacion}
                    </p>
                  </article>

                  <article className="pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <CatholicEmblem name="wheatGrapes" className="w-6 h-6" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                          {readings.evangelio.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#5A5046] tabular-nums">
                        {readings.evangelio.citation}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1C1815]">
                      {readings.evangelio.title}
                    </h2>
                    <div className="mt-4 space-y-3 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                      {readings.evangelio.paragraphs.map((p, idx) => (
                        <p
                          key={`ev-${idx}`}
                          className={
                            idx === 0
                              ? 'first-letter:text-4xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#9E1C20] first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:leading-none'
                              : undefined
                          }
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </article>
                </>
              )}
              {readings.sourceReflectionParagraphs &&
                readings.sourceReflectionParagraphs.length > 0 && (
                  <article className="pt-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                        Comentario de la fuente seleccionada
                      </span>
                      {readings.sourceReflectionAuthor && (
                        <span className="text-xs text-[#9E1C20]">
                          {readings.sourceReflectionAuthor}
                        </span>
                      )}
                    </div>
                    {readings.sourceReflectionTitle && (
                      <h2 className="mt-2 font-serif text-xl font-semibold text-[#1C1815]">
                        {readings.sourceReflectionTitle}
                      </h2>
                    )}
                    <div className="mt-3 space-y-3 text-base text-[#5A5046] leading-relaxed max-w-prose">
                      {readings.sourceReflectionParagraphs.map((p, idx) => (
                        <p key={`src-ref-${idx}`}>{p}</p>
                      ))}
                    </div>
                  </article>
                )}
            </div>
          </div>

          {/* Right Sidebar: CEM Euchology Suggestion + Direct Links */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="border border-[#DFD5C3] border-t-2 border-t-[#9E1C20] bg-[#FCFBF7] rounded-sm p-6 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    Eucología del Día (Calendario CEM)
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1C1815]">
                    Sugerencia de Eucología
                  </h2>
                </div>
                <CatholicEmblem name="chaliceHost" className="w-9 h-9" />
              </div>
              <p className="mt-2 text-sm text-[#5A5046] leading-relaxed">
                {readings.euchologyNote}
              </p>
              <p className="mt-2 text-xs text-[#9E1C20] italic">
                {activeSource.euchologyFocus}
              </p>

              <dl className="mt-6 space-y-4 divide-y divide-[#DFD5C3]/80 text-sm">
                <div className="pt-1">
                  <dt className="font-semibold text-[#9E1C20]">Antífona de entrada</dt>
                  <dd className="mt-1 text-[#1C1815] leading-relaxed">{euchology.entradaAntiphon}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-[#9E1C20]">Oración Colecta</dt>
                  <dd className="mt-1 text-[#1C1815] leading-relaxed">{euchology.colecta}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-[#9E1C20]">Sobre las Ofrendas</dt>
                  <dd className="mt-1 text-[#1C1815] leading-relaxed">{euchology.sobreLasOfrendas}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-[#9E1C20]">Prefacio</dt>
                  <dd className="mt-1 text-[#1C1815] leading-relaxed">{euchology.prefacio}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-[#9E1C20]">Antífona de Comunión</dt>
                  <dd className="mt-1 text-[#1C1815] leading-relaxed">{euchology.comunionAntiphon}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-[#9E1C20]">Después de la Comunión</dt>
                  <dd className="mt-1 text-[#1C1815] leading-relaxed">{euchology.despuesDeLaComunion}</dd>
                </div>
                {euchology.bendicionSolemne && (
                  <div className="pt-4">
                    <dt className="font-semibold text-[#9E1C20]">Bendición Solemne</dt>
                    <dd className="mt-1 text-[#1C1815] leading-relaxed">{euchology.bendicionSolemne}</dd>
                  </div>
                )}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
