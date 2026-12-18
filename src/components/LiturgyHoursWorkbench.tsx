import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Plus,
  RefreshCw,
  Save,
  Trash2,
} from 'lucide-react';
import type {
  CanonicalHour,
  CelebrationRank,
  EuchologySet,
  HourPreparation,
  LiturgicalDayInfo,
  LiveLiturgyHourResponse,
  LiturgySourceId,
} from '../types/liturgy';
import {
  buildLiturgySourcesForDate,
  OFFICIAL_LITURGY_SOURCES,
} from '../lib/liturgyEngine';
import {
  buildLiturgyHourPdfBlob,
  buildLiveLiturgyHourPdfBlob,
  sanitizeFilenameSlug,
  triggerBlobDownload,
} from '../lib/downloadHelper';
import { CatholicEmblem, SectionEmblemHeader } from './CatholicEmblems';

interface LiturgyHoursWorkbenchProps {
  day: LiturgicalDayInfo;
  rank: CelebrationRank;
  selectedHour: CanonicalHour;
  onHourChange: (hour: CanonicalHour) => void;
  selectedSourceId: LiturgySourceId;
  onSourceChange: (sourceId: LiturgySourceId) => void;
  liveHourData: LiveLiturgyHourResponse | null;
  syncLoading?: boolean;
  syncError?: string | null;
  onRefreshSourceHour?: () => void;
  hourPrep: HourPreparation;
  euchology: EuchologySet;
  customPreces: string[];
  onUpdatePreces: (preces: string[]) => void;
  customNotes: string;
  onUpdateNotes: (notes: string) => void;
  onSavePreparation: () => void;
  onCopySheet: () => void;
  justSaved: boolean;
  sheetCopied: boolean;
  onBackHome: () => void;
}

const HOURS_TABS: Array<{ id: CanonicalHour; label: string }> = [
  { id: 'oficio', label: 'Oficio de Lectura' },
  { id: 'laudes', label: 'Laudes' },
  { id: 'intermedia', label: 'Hora Intermedia' },
  { id: 'visperas', label: 'Vísperas' },
  { id: 'completas', label: 'Completas' },
];

const RANK_LABELS: Record<CelebrationRank, string> = {
  solemnidad: 'Solemnidad',
  fiesta: 'Fiesta',
  memoria_obligatoria: 'Memoria obligatoria',
  memoria_libre: 'Memoria libre',
  feria: 'Feria',
};

export const LiturgyHoursWorkbench: React.FC<LiturgyHoursWorkbenchProps> = ({
  day,
  rank,
  selectedHour,
  onHourChange,
  selectedSourceId,
  onSourceChange,
  liveHourData,
  syncLoading = false,
  syncError = null,
  onRefreshSourceHour,
  hourPrep,
  euchology,
  customPreces,
  onUpdatePreces,
  customNotes,
  onUpdateNotes,
  onSavePreparation,
  onCopySheet,
  justSaved,
  sheetCopied,
  onBackHome,
}) => {
  const sources = buildLiturgySourcesForDate(day.date, selectedHour);
  const activeSource = sources.find((s) => s.id === selectedSourceId) ?? sources[0];
  const [newPrex, setNewPrex] = useState('');
  const [downloaded, setDownloaded] = useState(false);
  const [useLocalBase, setUseLocalBase] = useState(false);

  const showingLiveText = Boolean(liveHourData && liveHourData.sections.length > 0 && !useLocalBase);

  const handleDownloadHour = () => {
    const pdfBlob =
      showingLiveText && liveHourData
        ? buildLiveLiturgyHourPdfBlob(day, RANK_LABELS[rank], liveHourData, customNotes)
        : buildLiturgyHourPdfBlob(
            day,
            RANK_LABELS[rank],
            hourPrep,
            customPreces,
            customNotes
          );
    const filename = `${sanitizeFilenameSlug(
      `${hourPrep.hourLabel}-${showingLiveText ? selectedSourceId : 'base'}-${day.date}`
    )}.pdf`;
    if (triggerBlobDownload(filename, pdfBlob)) {
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 1800);
    }
  };

  const handleAddPrex = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newPrex.trim();
    if (!trimmed) return;
    onUpdatePreces([...customPreces, trimmed]);
    setNewPrex('');
  };

  const handleRemovePrex = (idx: number) => {
    onUpdatePreces(customPreces.filter((_, i) => i !== idx));
  };

  return (
    <section id="liturgia" className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 no-print">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5046] hover:text-[#9E1C20] underline underline-offset-4 cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al resumen general</span>
          </button>
        </div>

        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C3]">
          <SectionEmblemHeader
            symbol="liturgicalSun"
            kicker={`01 · Oficio Divino Completo · ${day.formattedDate}`}
            title={`Liturgia de las Horas — ${hourPrep.hourLabel}`}
            subtitle={`Celebración: ${day.celebrationTitle} (${RANK_LABELS[rank]}). Semana ${day.psalterWeek} del Salterio · Color ${day.color}.`}
          />

          <div
            role="tablist"
            aria-label="Horas canónicas"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-[#EFE9DC] border border-[#DFD5C3] rounded-sm shrink-0 self-start xl:self-auto no-print"
          >
            {HOURS_TABS.map((tab) => {
              const isActive = selectedHour === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onHourChange(tab.id)}
                  className={`px-2.5 sm:px-3 py-2 min-h-[40px] text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FCFBF7] text-[#9E1C20] border border-[#D4C7B2] font-semibold'
                      : 'text-[#5A5046] hover:text-[#1C1815]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Source Picker (3 Official Liturgy Sources — GitHub first, matching Readings dynamic) */}
        <div className="mt-6 no-print">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
              Escoger fuente de la Liturgia de las Horas
            </h2>
            <span className="text-xs text-[#5A5046]">
              Fuente activa: <strong className="text-[#9E1C20]">{activeSource.name}</strong>
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Fuentes oficiales de la Liturgia de las Horas"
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
                        setUseLocalBase(false);
                        onSourceChange(src.id);
                      }}
                      className="text-left w-full cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-lg font-semibold text-[#1C1815]">
                          {src.name}
                        </span>
                        <span
                          className={`text-xs font-semibold shrink-0 ${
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

          <div className="mt-4 p-4 bg-[#F3EEE3] border border-[#DFD5C3] rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs text-[#5A5046] leading-relaxed max-w-3xl">
                <span className="font-semibold text-[#1C1815]">{activeSource.name}: </span>
                {activeSource.editorialFocus}
              </p>
              <p className="text-xs italic text-[#9E1C20]">
                {activeSource.translationNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {liveHourData && (
                <button
                  type="button"
                  onClick={() => setUseLocalBase((v) => !v)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#1C1815] bg-[#FCFBF7] hover:bg-[#EAE1D0] border border-[#D4C7B2] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{useLocalBase ? 'Ver texto de la fuente' : 'Ver edición base / preces'}</span>
                </button>
              )}
              {onRefreshSourceHour && (
                <button
                  type="button"
                  onClick={() => {
                    setUseLocalBase(false);
                    onRefreshSourceHour();
                  }}
                  disabled={syncLoading}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 text-xs font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncLoading ? 'animate-spin' : ''}`} />
                  <span>
                    {syncLoading ? 'Sincronizando fuente...' : 'Sincronizar de fuente'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {syncError && (
            <div
              role="status"
              className="mt-3 px-4 py-2.5 border border-[#B88C32]/50 bg-[#FBF6EA] text-[#5C4415] text-xs rounded-sm"
            >
              {syncError} Se muestra el texto litúrgico base del calendario.
            </div>
          )}

          {liveHourData?.sourceSyncNote && !syncError && (
            <div className="mt-3 px-4 py-2.5 border border-[#DFD5C3] bg-[#FCFBF7] text-[#5A5046] text-xs rounded-sm flex flex-wrap items-center justify-between gap-2">
              <span>{liveHourData.sourceSyncNote}</span>
              <a
                href={liveHourData.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#9E1C20] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Ver en la fuente original</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Complete Liturgical Text Sheet */}
          <div className="lg:col-span-8 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#9E1C20]/25">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1815]">
                  {hourPrep.hourLabel} — Texto completo
                </h2>
                <p className="mt-1 text-xs font-medium text-[#9E1C20]">
                  {day.formattedDate} · Semana {day.psalterWeek} del Salterio · {RANK_LABELS[rank]}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={onCopySheet}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#1C1815] bg-[#F3EEE3] border border-[#D4C7B2] hover:bg-[#EAE1D0] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {sheetCopied ? <Check className="w-3.5 h-3.5 text-[#2D5A36]" /> : <Copy className="w-3.5 h-3.5 text-[#9E1C20]" />}
                  <span>{sheetCopied ? 'Hoja copiada' : 'Copiar hoja'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadHour}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-[#1C1815] bg-[#F3EEE3] border border-[#D4C7B2] hover:bg-[#EAE1D0] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {downloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2D5A36]" />
                      <span>PDF descargado</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 text-[#9E1C20]" />
                      <span>Descargar PDF</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onSavePreparation}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {justSaved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{justSaved ? 'Guardada' : 'Guardar preparación'}</span>
                </button>
              </div>
            </div>

            {syncLoading && !liveHourData && (
              <p className="mt-4 text-xs italic text-[#9E1C20]">
                Sincronizando la traducción íntegra de {activeSource.name}...
              </p>
            )}

            {showingLiveText && liveHourData && (
              <div className="mt-6 space-y-7 divide-y divide-[#DFD5C3]/80">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                  <div className="flex items-center gap-2.5">
                    <CatholicEmblem name="psalmHarp" className="w-7 h-7" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Traducción sincronizada · {liveHourData.sourceName}
                    </span>
                  </div>
                  {liveHourData.dayTitle && (
                    <span className="text-xs text-[#5A5046] font-medium">
                      {liveHourData.dayTitle}
                    </span>
                  )}
                </div>

                {liveHourData.sections.map((section, sIdx) => (
                  <div key={`live-sec-${sIdx}`} className="pt-6 first:pt-2 space-y-2">
                    {section.rubricHeading && (
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#9E1C20] uppercase tracking-wide pb-1">
                        {section.rubricHeading}
                      </h3>
                    )}
                    <div className="space-y-1 max-w-prose">
                      {section.lines.map((line, lIdx) => {
                        if (!line.text) {
                          return <div key={`sp-${sIdx}-${lIdx}`} className="h-3" aria-hidden="true" />;
                        }
                        if (line.rubricPrefix) {
                          return (
                            <p
                              key={`ln-${sIdx}-${lIdx}`}
                              className="font-serif text-lg text-[#1C1815] leading-relaxed"
                            >
                              <span className="font-semibold text-[#9E1C20] mr-1.5">
                                {line.rubricPrefix}
                              </span>
                              <span>{line.text}</span>
                            </p>
                          );
                        }
                        if (line.isRubric) {
                          return (
                            <p
                              key={`ln-${sIdx}-${lIdx}`}
                              className="text-sm italic text-[#9E1C20] leading-relaxed"
                            >
                              {line.text}
                            </p>
                          );
                        }
                        return (
                          <p
                            key={`ln-${sIdx}-${lIdx}`}
                            className="font-serif text-lg text-[#1C1815] leading-relaxed"
                          >
                            {line.text}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!showingLiveText && (
            <div className="mt-6 space-y-8 divide-y divide-[#DFD5C3]/80">
              {/* Invocación Inicial */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  Invocación Inicial
                </h3>
                <p className="font-serif text-lg text-[#1C1815] whitespace-pre-line leading-relaxed">
                  {hourPrep.openingVerse}
                </p>
              </div>

              {/* Invitatorio (Salmo 94 completo cuando corresponde) */}
              {hourPrep.invitatory && (
                <div className="pt-6 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Invitatorio — {hourPrep.invitatory.psalmTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-[#1C1815]">
                    <span className="font-semibold text-[#9E1C20]">Antífona: </span>
                    {hourPrep.invitatory.antiphon}
                  </p>
                  <div className="space-y-4 font-serif text-lg text-[#1C1815] leading-relaxed">
                    {hourPrep.invitatory.stanzas.map((stanza, idx) => (
                      <p key={`inv-stanza-${idx}`} className="whitespace-pre-line">
                        {stanza}
                      </p>
                    ))}
                  </div>
                  <p className="text-sm text-[#5A5046] italic">
                    Antífona: {hourPrep.invitatory.antiphon}
                  </p>
                </div>
              )}

              {/* Himno Completo */}
              <div className="pt-6 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  Himno — {hourPrep.hymn.title}
                </h3>
                <div className="space-y-4 font-serif italic text-lg text-[#1C1815] leading-relaxed">
                  {hourPrep.hymn.stanzas.map((stanza, idx) => (
                    <p key={`hymn-stanza-${idx}`} className="whitespace-pre-line">
                      {stanza}
                    </p>
                  ))}
                </div>
              </div>

              {/* Salmodia Completa */}
              <div className="pt-6 space-y-7">
                <div className="flex items-center gap-2.5">
                  <CatholicEmblem name="psalmHarp" className="w-6 h-6" />
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    Salmodia y Antífonas
                  </h3>
                </div>
                <div className="space-y-8 divide-y divide-[#DFD5C3]/70">
                  {hourPrep.psalms.map((psalm, index) => (
                    <article key={psalm.reference} className="pt-6 first:pt-0 space-y-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-xl font-semibold text-[#1C1815]">
                          {index + 1}. {psalm.reference} — {psalm.title}
                        </h4>
                        <span className="text-xs text-[#9E1C20]">{psalm.tone}</span>
                      </div>
                      <p className="text-sm text-[#1C1815] bg-[#F3EEE3] border border-[#DFD5C3] px-4 py-2.5 rounded-sm">
                        <span className="font-semibold text-[#9E1C20]">Antífona {index + 1}: </span>
                        {psalm.antiphon}
                      </p>
                      <div className="space-y-4 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                        {psalm.stanzas.map((stanza, sIdx) => (
                          <p key={`${psalm.reference}-s-${sIdx}`} className="whitespace-pre-line">
                            {stanza}
                          </p>
                        ))}
                      </div>
                      <p className="font-serif italic text-base text-[#5A5046] whitespace-pre-line">
                        {psalm.doxology}
                      </p>
                      <p className="text-sm text-[#5A5046]">
                        <span className="font-semibold text-[#9E1C20]">Antífona: </span>
                        {psalm.antiphon}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Lectura Breve / Primera Lectura + Responsorio */}
              <div className="pt-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    {hourPrep.shortReading.label}
                  </h3>
                  <span className="font-mono text-xs text-[#5A5046]">
                    {hourPrep.shortReading.citation}
                  </span>
                </div>
                <div className="space-y-3 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                  {hourPrep.shortReading.paragraphs.map((p, idx) => (
                    <p key={`sr-p-${idx}`}>{p}</p>
                  ))}
                </div>
                <div className="pt-2 space-y-1 text-sm text-[#5A5046] bg-[#F3EEE3] border border-[#DFD5C3] px-4 py-3 rounded-sm">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20] mb-1">
                    Responsorio
                  </p>
                  {hourPrep.shortReading.responsory.map((line, idx) => (
                    <p key={`sr-r-${idx}`}>{line}</p>
                  ))}
                </div>

                {/* Segunda Lectura (Oficio de Lectura) */}
                {hourPrep.patristicReading && (
                  <div className="mt-6 pt-6 border-t border-[#DFD5C3] space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Segunda Lectura — Oficio de Lectura
                    </h3>
                    <div>
                      <p className="font-serif text-xl font-semibold text-[#1C1815]">
                        {hourPrep.patristicReading.title}
                      </p>
                      <p className="text-xs font-medium text-[#5A5046] mt-0.5">
                        {hourPrep.patristicReading.author} · {hourPrep.patristicReading.work}
                      </p>
                    </div>
                    <div className="space-y-3 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                      {hourPrep.patristicReading.paragraphs.map((p, idx) => (
                        <p key={`pat-p-${idx}`}>{p}</p>
                      ))}
                    </div>
                    <div className="pt-2 space-y-1 text-sm text-[#5A5046] bg-[#F3EEE3] border border-[#DFD5C3] px-4 py-3 rounded-sm">
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20] mb-1">
                        Responsorio
                      </p>
                      {hourPrep.patristicReading.responsory.map((line, idx) => (
                        <p key={`pat-r-${idx}`}>{line}</p>
                      ))}
                    </div>
                  </div>
                )}

                {/* Te Deum (Oficio en Solemnidades y Fiestas) */}
                {hourPrep.teDeum && (
                  <div className="mt-6 pt-6 border-t border-[#DFD5C3] space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Himno — {hourPrep.teDeum.title}
                    </h3>
                    <div className="space-y-3 font-serif text-lg text-[#1C1815] leading-relaxed">
                      {hourPrep.teDeum.stanzas.map((stanza, idx) => (
                        <p key={`td-${idx}`} className="whitespace-pre-line">
                          {stanza}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Cántico Evangélico Completo (Benedictus / Magnificat / Nunc Dimittis) */}
              {hourPrep.canticle && (
                <div className="pt-6 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      {hourPrep.canticle.name}
                    </h3>
                    <span className="font-mono text-xs text-[#9E1C20]">
                      {hourPrep.canticle.reference}
                    </span>
                  </div>
                  <p className="text-sm text-[#1C1815] bg-[#F3EEE3] border border-[#DFD5C3] px-4 py-2.5 rounded-sm">
                    <span className="font-semibold text-[#9E1C20]">Antífona propia: </span>
                    {hourPrep.canticle.antiphon}
                  </p>
                  <div className="space-y-4 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                    {hourPrep.canticle.stanzas.map((stanza, idx) => (
                      <p key={`cant-s-${idx}`} className="whitespace-pre-line">
                        {stanza}
                      </p>
                    ))}
                  </div>
                  <p className="font-serif italic text-base text-[#5A5046] whitespace-pre-line">
                    {hourPrep.canticle.doxology}
                  </p>
                  <p className="text-sm text-[#5A5046]">
                    <span className="font-semibold text-[#9E1C20]">Antífona: </span>
                    {hourPrep.canticle.antiphon}
                  </p>
                </div>
              )}

              {/* Preces Editables + Padre Nuestro */}
              <div className="pt-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <CatholicEmblem name="incenseThurible" className="w-6 h-6" />
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    Preces y Súplicas Comunitarias
                  </h3>
                </div>
                <p className="text-sm text-[#1C1815]">{hourPrep.preces.intro}</p>
                <p className="text-sm font-medium italic text-[#5A5046]">
                  <span className="font-semibold not-italic text-[#9E1C20]">R/. </span>
                  {hourPrep.preces.response}
                </p>

                <ul className="space-y-2.5">
                  {customPreces.map((prex, idx) => (
                    <li
                      key={`${prex}-${idx}`}
                      className="flex items-start justify-between gap-4 text-sm text-[#1C1815] leading-relaxed py-2 border-b border-[#DFD5C3]/70 last:border-b-0"
                    >
                      <span>
                        <span className="font-mono text-xs text-[#9E1C20] mr-2 tabular-nums font-semibold">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {prex}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemovePrex(idx)}
                        aria-label={`Quitar petición ${idx + 1}`}
                        className="text-[#7C7062] hover:text-[#9E1C20] p-1 cursor-pointer no-print shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>

                <form onSubmit={handleAddPrex} className="flex flex-col sm:flex-row gap-2 no-print">
                  <label htmlFor="nueva-prex-input" className="sr-only">
                    Añadir petición a las preces
                  </label>
                  <input
                    id="nueva-prex-input"
                    type="text"
                    value={newPrex}
                    onChange={(e) => setNewPrex(e.target.value)}
                    placeholder="Agregar intención particular del seminario o diócesis..."
                    className="flex-1 min-h-[40px] px-3 py-2 text-sm bg-[#FCFBF7] border border-[#D4C7B2] rounded-sm focus:outline-none focus:border-[#9E1C20]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#1C1815] bg-[#F3EEE3] hover:bg-[#EAE1D0] border border-[#D4C7B2] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#9E1C20]" />
                    <span>Agregar prex</span>
                  </button>
                </form>

                {hourPrep.lordsPrayer && (
                  <div className="pt-4 space-y-2 border-t border-[#DFD5C3]/80">
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Padre Nuestro
                    </p>
                    {hourPrep.lordsPrayer.map((line, idx) => (
                      <p key={`pn-${idx}`} className="font-serif text-lg text-[#1C1815] leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Oración Conclusiva, Bendición y Antífona Mariana */}
              <div className="pt-6 space-y-4">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    Oración Conclusiva (Eucología del Día · CEM)
                  </h3>
                  <p className="mt-2 font-serif text-lg text-[#1C1815] leading-relaxed max-w-prose">
                    {hourPrep.concludingPrayer}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#DFD5C3]/80">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    Conclusión
                  </p>
                  <p className="mt-1.5 font-serif text-base text-[#1C1815] whitespace-pre-line">
                    {hourPrep.blessingAndDismissal}
                  </p>
                </div>

                {hourPrep.marianAntiphon && (
                  <div className="pt-4 border-t border-[#DFD5C3] bg-[#F3EEE3] p-4 rounded-sm">
                    <div className="flex items-center gap-2">
                      <CatholicEmblem name="marianMonogram" className="w-6 h-6" />
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                        Antífona final de la Santísima Virgen — {hourPrep.marianAntiphon.title}
                      </p>
                    </div>
                    <p className="mt-2 font-serif italic text-lg text-[#1C1815] leading-relaxed">
                      {hourPrep.marianAntiphon.text}
                    </p>
                  </div>
                )}

                <p className="text-xs italic text-[#9E1C20] pt-1">{hourPrep.rubricSuggestion}</p>
              </div>
            </div>
            )}
          </div>

          {/* Right margin column: CEM Euchology + Notes + Official Links */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-[#FCFBF7] border border-[#DFD5C3] border-t-2 border-t-[#9E1C20] rounded-sm p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    Eucología del Día (CEM)
                  </p>
                  <p className="mt-1 text-xs text-[#5A5046]">{euchology.cemReference}</p>
                </div>
                <CatholicEmblem name="chaliceHost" className="w-8 h-8" />
              </div>

              <dl className="mt-5 space-y-4 divide-y divide-[#DFD5C3]/80 text-sm">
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
                  <dt className="font-semibold text-[#9E1C20]">Prefacio sugerido</dt>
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

            <div className="bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 no-print">
              <label
                htmlFor="seminarian-notes"
                className="block text-xs font-semibold uppercase tracking-widest text-[#9E1C20]"
              >
                Notas de preparación litúrgica
              </label>
              <textarea
                id="seminarian-notes"
                rows={4}
                value={customNotes}
                onChange={(e) => onUpdateNotes(e.target.value)}
                placeholder="Tono de salmodia, lectores asignados, monaguillos, cantos de entrada y comunión..."
                className="mt-3 w-full p-3 text-sm text-[#1C1815] bg-[#F8F5EE] border border-[#D4C7B2] rounded-sm focus:outline-none focus:border-[#9E1C20]"
              />
            </div>

            <div className="bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 no-print">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                Portales de Liturgia de las Horas
              </h3>
              <ul className="mt-4 space-y-3 divide-y divide-[#DFD5C3]/70">
                {OFFICIAL_LITURGY_SOURCES.map((source) => (
                  <li key={source.url} className="pt-2.5 first:pt-0">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-2 text-sm font-medium text-[#1C1815] hover:text-[#9E1C20]"
                    >
                      <span>{source.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 mt-0.5 text-[#7C7062] group-hover:text-[#9E1C20] shrink-0" />
                    </a>
                    <p className="text-xs text-[#5A5046] mt-0.5">{source.scope}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
