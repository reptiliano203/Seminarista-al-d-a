import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Plus,
  Printer,
  Save,
  Trash2,
} from 'lucide-react';
import type {
  CanonicalHour,
  CelebrationRank,
  EuchologySet,
  HourPreparation,
  LiturgicalDayInfo,
} from '../types/liturgy';
import { OFFICIAL_LITURGY_SOURCES } from '../lib/liturgyEngine';

interface LiturgyHoursWorkbenchProps {
  day: LiturgicalDayInfo;
  selectedDate: string;
  onDateChange: (date: string) => void;
  rank: CelebrationRank;
  onRankChange: (rank: CelebrationRank) => void;
  selectedHour: CanonicalHour;
  onHourChange: (hour: CanonicalHour) => void;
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
  selectedDate,
  onDateChange,
  rank,
  onRankChange,
  selectedHour,
  onHourChange,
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
  const [newPrex, setNewPrex] = useState('');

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
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-950 underline underline-offset-4 cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al resumen general</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
              01 · Oficio Divino Completo · {day.formattedDate}
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950">
              Liturgia de las Horas — {hourPrep.hourLabel}
            </h1>
            <p className="mt-2 text-sm text-stone-600 max-w-2xl">
              Celebración: <span className="font-medium text-stone-900">{day.celebrationTitle}</span> ({RANK_LABELS[rank]}). Semana {day.psalterWeek} del Salterio · Eucología del Calendario CEM integrada.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Horas canónicas"
            className="flex flex-wrap items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded-md no-print"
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
                  className={`px-3 py-2 min-h-[40px] text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Date & Rank Quick Controls inside Liturgy Section */}
        <div className="mt-6 p-4 bg-white border border-stone-200 rounded-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end no-print">
          <div className="lg:col-span-4">
            <label htmlFor="lit-page-date" className="block text-xs font-medium text-stone-600 mb-1">
              Día litúrgico
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="lit-page-date"
                type="date"
                value={selectedDate}
                onChange={(e) => onDateChange(e.target.value)}
                className="w-full min-h-[40px] pl-9 pr-3 py-1.5 text-sm text-stone-900 bg-stone-50 border border-stone-300 rounded-md tabular-nums focus:outline-none focus:border-stone-900"
              />
            </div>
          </div>

          <div className="lg:col-span-4">
            <label htmlFor="lit-page-rank" className="block text-xs font-medium text-stone-600 mb-1">
              Grado de celebración
            </label>
            <select
              id="lit-page-rank"
              value={rank}
              onChange={(e) => onRankChange(e.target.value as CelebrationRank)}
              className="w-full min-h-[40px] px-3 py-1.5 text-sm text-stone-900 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:border-stone-900"
            >
              {Object.entries(RANK_LABELS).map(([val, label]) => (
                <option key={val} value={val}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-4 text-xs text-stone-500 leading-relaxed">
            Color litúrgico: <span className="font-semibold text-stone-900">{day.color}</span> · Ciclo {day.cycleSunday} / {day.cycleWeekday}.
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Complete Liturgical Text Sheet */}
          <div className="lg:col-span-8 bg-white border border-stone-200 rounded-sm p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-stone-200">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-950">
                  {hourPrep.hourLabel} — Texto completo
                </h2>
                <p className="mt-1 text-xs text-stone-500">
                  {day.formattedDate} · Semana {day.psalterWeek} del Salterio · {RANK_LABELS[rank]}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 no-print">
                <button
                  type="button"
                  onClick={onCopySheet}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-stone-700 border border-stone-300 hover:bg-stone-50 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {sheetCopied ? <Check className="w-3.5 h-3.5 text-emerald-800" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{sheetCopied ? 'Hoja copiada' : 'Copiar hoja'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-medium text-stone-700 border border-stone-300 hover:bg-stone-50 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir</span>
                </button>
                <button
                  type="button"
                  onClick={onSavePreparation}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-stone-900 hover:bg-stone-800 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {justSaved ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                  <span>{justSaved ? 'Guardada' : 'Guardar preparación'}</span>
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-8 divide-y divide-stone-200">
              {/* Invocación Inicial */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  Invocación Inicial
                </h3>
                <p className="font-serif text-lg text-stone-900 whitespace-pre-line leading-relaxed">
                  {hourPrep.openingVerse}
                </p>
              </div>

              {/* Invitatorio (Salmo 94 completo cuando corresponde) */}
              {hourPrep.invitatory && (
                <div className="pt-6 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                      Invitatorio — {hourPrep.invitatory.psalmTitle}
                    </h3>
                  </div>
                  <p className="text-sm text-stone-800">
                    <span className="font-semibold text-stone-950">Antífona: </span>
                    {hourPrep.invitatory.antiphon}
                  </p>
                  <div className="space-y-4 font-serif text-lg text-stone-800 leading-relaxed">
                    {hourPrep.invitatory.stanzas.map((stanza, idx) => (
                      <p key={`inv-stanza-${idx}`} className="whitespace-pre-line">
                        {stanza}
                      </p>
                    ))}
                  </div>
                  <p className="text-sm text-stone-700 italic">
                    Antífona: {hourPrep.invitatory.antiphon}
                  </p>
                </div>
              )}

              {/* Himno Completo */}
              <div className="pt-6 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  Himno — {hourPrep.hymn.title}
                </h3>
                <div className="space-y-4 font-serif italic text-lg text-stone-900 leading-relaxed">
                  {hourPrep.hymn.stanzas.map((stanza, idx) => (
                    <p key={`hymn-stanza-${idx}`} className="whitespace-pre-line">
                      {stanza}
                    </p>
                  ))}
                </div>
              </div>

              {/* Salmodia Completa */}
              <div className="pt-6 space-y-7">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  Salmodia y Antífonas
                </h3>
                <div className="space-y-8 divide-y divide-stone-100">
                  {hourPrep.psalms.map((psalm, index) => (
                    <article key={psalm.reference} className="pt-6 first:pt-0 space-y-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-xl font-semibold text-stone-950">
                          {index + 1}. {psalm.reference} — {psalm.title}
                        </h4>
                        <span className="text-xs text-stone-500">{psalm.tone}</span>
                      </div>
                      <p className="text-sm text-stone-800 bg-[#FAFAF9] border border-stone-200 px-4 py-2.5 rounded-sm">
                        <span className="font-semibold text-stone-950">Antífona {index + 1}: </span>
                        {psalm.antiphon}
                      </p>
                      <div className="space-y-4 font-serif text-lg text-stone-800 leading-relaxed max-w-prose">
                        {psalm.stanzas.map((stanza, sIdx) => (
                          <p key={`${psalm.reference}-s-${sIdx}`} className="whitespace-pre-line">
                            {stanza}
                          </p>
                        ))}
                      </div>
                      <p className="font-serif italic text-base text-stone-700 whitespace-pre-line">
                        {psalm.doxology}
                      </p>
                      <p className="text-sm text-stone-700">
                        <span className="font-semibold text-stone-900">Antífona: </span>
                        {psalm.antiphon}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Lectura Breve / Primera Lectura + Responsorio */}
              <div className="pt-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                    {hourPrep.shortReading.label}
                  </h3>
                  <span className="font-mono text-xs text-stone-600">
                    {hourPrep.shortReading.citation}
                  </span>
                </div>
                <div className="space-y-3 font-serif text-lg text-stone-900 leading-relaxed max-w-prose">
                  {hourPrep.shortReading.paragraphs.map((p, idx) => (
                    <p key={`sr-p-${idx}`}>{p}</p>
                  ))}
                </div>
                <div className="pt-2 space-y-1 text-sm text-stone-700 bg-[#FAFAF9] border border-stone-200 px-4 py-3 rounded-sm">
                  <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-1">
                    Responsorio
                  </p>
                  {hourPrep.shortReading.responsory.map((line, idx) => (
                    <p key={`sr-r-${idx}`}>{line}</p>
                  ))}
                </div>

                {/* Segunda Lectura (Oficio de Lectura) */}
                {hourPrep.patristicReading && (
                  <div className="mt-6 pt-6 border-t border-stone-200 space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                      Segunda Lectura — Oficio de Lectura
                    </h3>
                    <div>
                      <p className="font-serif text-xl font-semibold text-stone-950">
                        {hourPrep.patristicReading.title}
                      </p>
                      <p className="text-xs font-medium text-stone-600 mt-0.5">
                        {hourPrep.patristicReading.author} · {hourPrep.patristicReading.work}
                      </p>
                    </div>
                    <div className="space-y-3 font-serif text-lg text-stone-800 leading-relaxed max-w-prose">
                      {hourPrep.patristicReading.paragraphs.map((p, idx) => (
                        <p key={`pat-p-${idx}`}>{p}</p>
                      ))}
                    </div>
                    <div className="pt-2 space-y-1 text-sm text-stone-700 bg-[#FAFAF9] border border-stone-200 px-4 py-3 rounded-sm">
                      <p className="text-xs font-semibold uppercase tracking-widest text-stone-500 mb-1">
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
                  <div className="mt-6 pt-6 border-t border-stone-200 space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                      Himno — {hourPrep.teDeum.title}
                    </h3>
                    <div className="space-y-3 font-serif text-lg text-stone-900 leading-relaxed">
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
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                      {hourPrep.canticle.name}
                    </h3>
                    <span className="font-mono text-xs text-stone-500">
                      {hourPrep.canticle.reference}
                    </span>
                  </div>
                  <p className="text-sm text-stone-800 bg-[#FAFAF9] border border-stone-200 px-4 py-2.5 rounded-sm">
                    <span className="font-semibold text-stone-950">Antífona propia: </span>
                    {hourPrep.canticle.antiphon}
                  </p>
                  <div className="space-y-4 font-serif text-lg text-stone-900 leading-relaxed max-w-prose">
                    {hourPrep.canticle.stanzas.map((stanza, idx) => (
                      <p key={`cant-s-${idx}`} className="whitespace-pre-line">
                        {stanza}
                      </p>
                    ))}
                  </div>
                  <p className="font-serif italic text-base text-stone-700 whitespace-pre-line">
                    {hourPrep.canticle.doxology}
                  </p>
                  <p className="text-sm text-stone-700">
                    <span className="font-semibold text-stone-900">Antífona: </span>
                    {hourPrep.canticle.antiphon}
                  </p>
                </div>
              )}

              {/* Preces Editables + Padre Nuestro */}
              <div className="pt-6 space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                  Preces y Súplicas Comunitarias
                </h3>
                <p className="text-sm text-stone-800">{hourPrep.preces.intro}</p>
                <p className="text-sm font-medium italic text-stone-700">
                  R/. {hourPrep.preces.response}
                </p>

                <ul className="space-y-2.5">
                  {customPreces.map((prex, idx) => (
                    <li
                      key={`${prex}-${idx}`}
                      className="flex items-start justify-between gap-4 text-sm text-stone-800 leading-relaxed py-2 border-b border-stone-100 last:border-b-0"
                    >
                      <span>
                        <span className="font-mono text-xs text-stone-400 mr-2 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {prex}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemovePrex(idx)}
                        aria-label={`Quitar petición ${idx + 1}`}
                        className="text-stone-400 hover:text-rose-700 p-1 cursor-pointer no-print shrink-0"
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
                    className="flex-1 min-h-[40px] px-3 py-2 text-sm bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:border-stone-900"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-stone-800 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-md cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Agregar prex</span>
                  </button>
                </form>

                {hourPrep.lordsPrayer && (
                  <div className="pt-4 space-y-2 border-t border-stone-100">
                    <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                      Padre Nuestro
                    </p>
                    {hourPrep.lordsPrayer.map((line, idx) => (
                      <p key={`pn-${idx}`} className="font-serif text-lg text-stone-900 leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              {/* Oración Conclusiva, Bendición y Antífona Mariana */}
              <div className="pt-6 space-y-4">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                    Oración Conclusiva (Eucología del Día · CEM)
                  </h3>
                  <p className="mt-2 font-serif text-lg text-stone-950 leading-relaxed max-w-prose">
                    {hourPrep.concludingPrayer}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100">
                  <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                    Conclusión
                  </p>
                  <p className="mt-1.5 font-serif text-base text-stone-800 whitespace-pre-line">
                    {hourPrep.blessingAndDismissal}
                  </p>
                </div>

                {hourPrep.marianAntiphon && (
                  <div className="pt-4 border-t border-stone-200 bg-[#FAFAF9] p-4 rounded-sm">
                    <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                      Antífona final de la Santísima Virgen — {hourPrep.marianAntiphon.title}
                    </p>
                    <p className="mt-2 font-serif italic text-lg text-stone-900 leading-relaxed">
                      {hourPrep.marianAntiphon.text}
                    </p>
                  </div>
                )}

                <p className="text-xs text-stone-500 pt-1">{hourPrep.rubricSuggestion}</p>
              </div>
            </div>
          </div>

          {/* Right margin column: CEM Euchology + Notes + Official Links */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-white border border-stone-200 rounded-sm p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Eucología del Día (CEM)
              </p>
              <p className="mt-1 text-xs text-stone-500">{euchology.cemReference}</p>

              <dl className="mt-5 space-y-4 divide-y divide-stone-200 text-sm">
                <div className="pt-1">
                  <dt className="font-semibold text-stone-900">Antífona de entrada</dt>
                  <dd className="mt-1 text-stone-700 leading-relaxed">{euchology.entradaAntiphon}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-stone-900">Oración Colecta</dt>
                  <dd className="mt-1 text-stone-700 leading-relaxed">{euchology.colecta}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-stone-900">Sobre las Ofrendas</dt>
                  <dd className="mt-1 text-stone-700 leading-relaxed">{euchology.sobreLasOfrendas}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-stone-900">Prefacio sugerido</dt>
                  <dd className="mt-1 text-stone-700 leading-relaxed">{euchology.prefacio}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-stone-900">Antífona de Comunión</dt>
                  <dd className="mt-1 text-stone-700 leading-relaxed">{euchology.comunionAntiphon}</dd>
                </div>
                <div className="pt-4">
                  <dt className="font-semibold text-stone-900">Después de la Comunión</dt>
                  <dd className="mt-1 text-stone-700 leading-relaxed">{euchology.despuesDeLaComunion}</dd>
                </div>
                {euchology.bendicionSolemne && (
                  <div className="pt-4">
                    <dt className="font-semibold text-stone-900">Bendición Solemne</dt>
                    <dd className="mt-1 text-stone-700 leading-relaxed">{euchology.bendicionSolemne}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="bg-white border border-stone-200 rounded-sm p-6 no-print">
              <label
                htmlFor="seminarian-notes"
                className="block text-xs font-semibold uppercase tracking-widest text-stone-500"
              >
                Notas de preparación litúrgica
              </label>
              <textarea
                id="seminarian-notes"
                rows={4}
                value={customNotes}
                onChange={(e) => onUpdateNotes(e.target.value)}
                placeholder="Tono de salmodia, lectores asignados, monaguillos, cantos de entrada y comunión..."
                className="mt-3 w-full p-3 text-sm text-stone-900 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:border-stone-900"
              />
            </div>

            <div className="bg-white border border-stone-200 rounded-sm p-6 no-print">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-500">
                Portales de Liturgia de las Horas
              </h3>
              <ul className="mt-4 space-y-3 divide-y divide-stone-100">
                {OFFICIAL_LITURGY_SOURCES.map((source) => (
                  <li key={source.url} className="pt-2.5 first:pt-0">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-2 text-sm font-medium text-stone-900 hover:text-stone-600"
                    >
                      <span>{source.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 mt-0.5 text-stone-400 group-hover:text-stone-700 shrink-0" />
                    </a>
                    <p className="text-xs text-stone-500 mt-0.5">{source.scope}</p>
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
