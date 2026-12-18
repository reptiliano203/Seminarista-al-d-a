import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Check, Copy, Download, ExternalLink, RefreshCw } from 'lucide-react';
import type { RitualCategory, RitualDetail, RitualSummary } from '../types/liturgy';
import { SafeImage } from './SafeImage';
import {
  buildRitualDownloadHtml,
  sanitizeFilenameSlug,
  triggerFileDownload,
} from '../lib/downloadHelper';

interface RitualesSectionProps {
  rituals: RitualSummary[];
  catalogLoading: boolean;
  catalogError: string | null;
  selectedRitualUrl: string;
  activeDetail: RitualDetail | null;
  detailLoading: boolean;
  detailError: string | null;
  onSelectRitual: (ritual: RitualSummary) => void;
  onRefreshCatalog: () => void;
  onBackHome: () => void;
}

const RITUAL_TABS: RitualCategory[] = [
  'Todos',
  'Libros y Rituales',
  'Sacramentos',
  'Sacramentales',
  'Liturgia Episcopal',
  'Ritos del Año',
];

export const RitualesSection: React.FC<RitualesSectionProps> = ({
  rituals,
  catalogLoading,
  catalogError,
  selectedRitualUrl,
  activeDetail,
  detailLoading,
  detailError,
  onSelectRitual,
  onRefreshCatalog,
  onBackHome,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<RitualCategory>('Todos');
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadRitual = () => {
    if (!activeDetail) return;
    const html = buildRitualDownloadHtml(activeDetail);
    const filename = `${sanitizeFilenameSlug(activeDetail.title)}.html`;
    if (triggerFileDownload(filename, html)) {
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 1800);
    }
  };

  const visibleList =
    categoryFilter === 'Todos'
      ? rituals
      : rituals.filter((r) => r.category === categoryFilter);

  const handleCopyRitual = async () => {
    if (!activeDetail) return;
    const text = [
      activeDetail.title.toUpperCase(),
      `Categoría: ${activeDetail.category} · Fuente: ${activeDetail.sourceName}`,
      '',
      ...activeDetail.sections.flatMap((sec) => [
        ...(sec.rubricHeading ? [sec.rubricHeading] : []),
        ...sec.paragraphs,
        '',
      ]),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <section id="rituales" className="py-10 sm:py-14">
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

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C3]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
              06 · Rituale Romanum · Acervo de Liturgia Papal
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1815]">
              Rituales Eclesiales y Sacramentales
            </h1>
            <p className="mt-2 text-base text-[#5A5046] max-w-2xl">
              Rúbricas en rojo, normas ceremoniales, sacramentales y ritos oficiales tomados directamente de{' '}
              <a
                href="https://liturgiapapal.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9E1C20] font-medium underline underline-offset-4"
              >
                liturgiapapal.org
              </a>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={onRefreshCatalog}
            disabled={catalogLoading}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#1C1815] bg-[#FCFBF7] hover:bg-[#F3EEE3] border border-[#D4C7B2] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 self-start no-print"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#9E1C20] ${catalogLoading ? 'animate-spin' : ''}`} />
            <span>{catalogLoading ? 'Actualizando índice...' : 'Sincronizar rituales'}</span>
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Categorías de rituales"
          className="mt-6 flex flex-wrap items-center gap-1 p-1 bg-[#EFE9DC] border border-[#DFD5C3] rounded-sm no-print"
        >
          {RITUAL_TABS.map((tab) => {
            const isActive = categoryFilter === tab;
            const count =
              tab === 'Todos'
                ? rituals.length
                : rituals.filter((r) => r.category === tab).length;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setCategoryFilter(tab)}
                className={`px-3 py-1.5 min-h-[38px] text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#FCFBF7] text-[#9E1C20] border border-[#D4C7B2] font-semibold'
                    : 'text-[#5A5046] hover:text-[#1C1815]'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        {catalogError && (
          <div
            role="status"
            className="mt-4 px-4 py-2.5 border border-[#DFD5C3] bg-[#F3EEE3] text-[#5A5046] text-xs rounded-sm"
          >
            {catalogError}
          </div>
        )}

        {/* Two-column Ritual Book Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Index Column */}
          <aside className="lg:col-span-4 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm overflow-hidden no-print">
            <div className="px-5 py-4 border-b border-[#DFD5C3] bg-[#9E1C20] text-[#FCFBF7] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#E6C57A]" />
                <span className="font-serif text-lg font-semibold tracking-wide">
                  Índice de Rituales
                </span>
              </div>
              <span className="font-mono text-xs text-[#F3EEE3] tabular-nums">
                {visibleList.length}
              </span>
            </div>

            <ul className="divide-y divide-[#DFD5C3]/70 max-h-[680px] overflow-y-auto">
              {visibleList.map((item, idx) => {
                const isSelected = item.url === selectedRitualUrl;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectRitual(item)}
                      className={`w-full text-left px-5 py-3.5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#F3EEE3] border-r-2 border-r-[#9E1C20]'
                          : 'hover:bg-[#F8F5EE]'
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs font-medium text-[#9E1C20] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`font-serif text-lg leading-snug ${
                              isSelected ? 'font-semibold text-[#9E1C20]' : 'font-medium text-[#1C1815]'
                            }`}
                          >
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#5A5046]">{item.category}</p>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Right Ritual Book Page Reading Sheet */}
          <div className="lg:col-span-8 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 sm:p-10">
            {detailLoading && !activeDetail ? (
              <div className="py-12 space-y-4" aria-busy="true">
                <div className="h-4 w-44 bg-[#EFE9DC] rounded animate-pulse" />
                <div className="h-9 w-80 bg-[#EFE9DC] rounded animate-pulse" />
                <div className="space-y-2 pt-4">
                  <div className="h-4 w-full bg-[#F3EEE3] rounded animate-pulse" />
                  <div className="h-4 w-11/12 bg-[#F3EEE3] rounded animate-pulse" />
                  <div className="h-4 w-4/5 bg-[#F3EEE3] rounded animate-pulse" />
                </div>
              </div>
            ) : activeDetail ? (
              <article>
                {/* Running Header mimicking a printed Roman Ritual book page */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#9E1C20]/30">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                    Rituale · {activeDetail.category}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 no-print">
                    <button
                      type="button"
                      onClick={handleCopyRitual}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#1C1815] bg-[#F3EEE3] hover:bg-[#EAE1D0] border border-[#D4C7B2] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2D5A36]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#9E1C20]" />
                          <span>Copiar texto</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadRitual}
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#1C1815] bg-[#F3EEE3] hover:bg-[#EAE1D0] border border-[#D4C7B2] rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {downloaded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2D5A36]" />
                          <span>Descargado</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5 text-[#9E1C20]" />
                          <span>Descargar</span>
                        </>
                      )}
                    </button>
                    <a
                      href={activeDetail.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm whitespace-nowrap shrink-0"
                    >
                      <span>Abrir en Liturgia Papal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {detailLoading && (
                  <p className="mt-3 text-xs italic text-[#9E1C20]">
                    Descargando texto completo y rúbricas desde liturgiapapal.org...
                  </p>
                )}

                {detailError && (
                  <p className="mt-3 text-xs text-[#9E1C20]">
                    {detailError} — Puedes abrir el texto directo en Liturgia Papal.
                  </p>
                )}

                <h2 className="mt-5 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1815] leading-tight">
                  {activeDetail.title}
                </h2>

                {activeDetail.imageUrl && (
                  <figure className="mt-6 overflow-hidden border border-[#DFD5C3] bg-[#F3EEE3] rounded-sm max-w-xl">
                    <SafeImage
                      src={activeDetail.imageUrl}
                      alt={activeDetail.title}
                      className="w-full max-h-80 object-cover"
                      fallbackTitle={activeDetail.title}
                    />
                  </figure>
                )}

                <div className="mt-8 space-y-8 max-w-prose">
                  {activeDetail.sections.map((section, sIdx) => (
                    <div key={`${activeDetail.id}-sec-${sIdx}`} className="space-y-3">
                      {section.rubricHeading && (
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#9E1C20] pt-2 border-t border-[#DFD5C3]/70">
                          {section.rubricHeading}
                        </h3>
                      )}

                      {section.paragraphs.map((para, pIdx) => {
                        const numberedMatch = /^(\d{1,3}\.|[a-z]\)|V\/\.|R\/\.)\s*(.*)$/i.exec(para);
                        if (numberedMatch) {
                          return (
                            <p
                              key={`${activeDetail.id}-p-${sIdx}-${pIdx}`}
                              className="text-base sm:text-lg text-[#1C1815] leading-relaxed"
                            >
                              <span className="font-semibold text-[#9E1C20] mr-2 tabular-nums">
                                {numberedMatch[1]}
                              </span>
                              <span>{numberedMatch[2]}</span>
                            </p>
                          );
                        }
                        return (
                          <p
                            key={`${activeDetail.id}-p-${sIdx}-${pIdx}`}
                            className="text-base sm:text-lg text-[#1C1815] leading-relaxed"
                          >
                            {para}
                          </p>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </article>
            ) : (
              <div className="py-12 text-center text-[#5A5046]">
                Selecciona un ritual del índice para consultar sus rúbricas y desarrollo litúrgico.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
