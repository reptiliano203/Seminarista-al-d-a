import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  RefreshCw,
  Search,
} from 'lucide-react';
import type {
  RitualCategory,
  RitualDetail,
  RitualPdfAttachment,
  RitualSummary,
} from '../types/liturgy';
import {
  buildRitualOriginalPdfBundleProxyUrl,
  buildRitualOriginalPdfProxyUrl,
  sanitizeFilenameSlug,
  triggerBlobDownload,
} from '../lib/downloadHelper';
import { PdfOriginalViewer } from './PdfOriginalViewer';
import {
  CatholicEmblem,
  SectionEmblemHeader,
  type CatholicSymbolName,
} from './CatholicEmblems';

const RITUAL_CATEGORY_EMBLEMS: Record<Exclude<RitualCategory, 'Todos'>, CatholicSymbolName> = {
  'Libros y Rituales': 'ritualCross',
  Sacramentos: 'anointingVessel',
  Sacramentales: 'fleurDeLis',
  'Liturgia Episcopal': 'mitreStaff',
  'Ritos del Año': 'liturgicalSun',
};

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
  'Sacramentos',
  'Libros y Rituales',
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
  onSelectRitual,
  onRefreshCatalog,
  onBackHome,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<RitualCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewOpen, setPreviewOpen] = useState(true);
  const [activeAttachment, setActiveAttachment] = useState<RitualPdfAttachment | null>(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [downloadingPartUrl, setDownloadingPartUrl] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const selectedSummary = useMemo(
    () => rituals.find((r) => r.url === selectedRitualUrl) ?? null,
    [rituals, selectedRitualUrl]
  );

  const attachments: RitualPdfAttachment[] = useMemo(() => {
    if (selectedSummary?.pdfAttachments?.length) return selectedSummary.pdfAttachments;
    if (activeDetail?.pdfAttachments?.length) return activeDetail.pdfAttachments;
    return [];
  }, [selectedSummary, activeDetail]);

  const currentTitle = selectedSummary?.title || activeDetail?.title || 'Ritual de Liturgia Papal';
  const currentCategory = selectedSummary?.category || activeDetail?.category || 'Sacramentos';
  const currentSourceUrl = selectedSummary?.url || activeDetail?.url || 'https://liturgiapapal.org/';

  // Reset to first original PDF automatically when switching rituals
  useEffect(() => {
    setActiveAttachment(attachments[0] ?? null);
    setPreviewOpen(true);
    setDownloadError(null);
    setDownloaded(false);
  }, [selectedRitualUrl, attachments]);

  const visibleList = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rituals.filter((r) => {
      if (categoryFilter !== 'Todos' && r.category !== categoryFilter) return false;
      if (q && !r.title.toLowerCase().includes(q) && !r.category.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [rituals, categoryFilter, searchQuery]);

  const downloadSingleOriginal = async (
    att: RitualPdfAttachment,
    filenameTitle?: string
  ): Promise<boolean> => {
    const slug = sanitizeFilenameSlug(filenameTitle || att.title);
    const proxyUrl = buildRitualOriginalPdfProxyUrl(att.url, slug);
    const res = await fetch(proxyUrl, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) return false;
    const blob = await res.blob();
    if (blob.size < 100) return false;
    return triggerBlobDownload(`${slug}.pdf`, blob);
  };

  const handleDownloadPart = async (att: RitualPdfAttachment) => {
    setDownloadError(null);
    setDownloadingPartUrl(att.url);
    try {
      const ok = await downloadSingleOriginal(att);
      if (!ok) {
        setDownloadError(
          `No se pudo descargar "${att.title}" desde liturgiapapal.org. Intenta abrirlo en una pestaña nueva.`
        );
      }
    } catch {
      setDownloadError(
        `Tiempo de espera agotado al descargar "${att.title}" desde liturgiapapal.org.`
      );
    } finally {
      setDownloadingPartUrl(null);
    }
  };

  const handleDownloadMain = async () => {
    if (attachments.length === 0) return;
    setDownloadError(null);
    setDownloadingPdf(true);

    try {
      if (attachments.length === 1) {
        const ok = await downloadSingleOriginal(attachments[0], currentTitle);
        if (ok) {
          setDownloaded(true);
          setTimeout(() => setDownloaded(false), 1800);
        } else {
          setDownloadError(
            'No se pudo descargar el PDF original desde liturgiapapal.org en este momento.'
          );
        }
        return;
      }

      // Multi-part ritual book: if > 10 parts download the currently viewed original part directly,
      // or bundle up to 10 original PDFs losslessly into a single file.
      if (attachments.length > 10) {
        const target = activeAttachment || attachments[0];
        const ok = await downloadSingleOriginal(target, `${currentTitle}-${target.title}`);
        if (ok) {
          setDownloaded(true);
          setTimeout(() => setDownloaded(false), 1800);
        } else {
          setDownloadError('No se pudo descargar esta parte original desde liturgiapapal.org.');
        }
        return;
      }

      const slug = sanitizeFilenameSlug(currentTitle);
      const bundleUrl = buildRitualOriginalPdfBundleProxyUrl(
        attachments.map((a) => a.url),
        slug
      );
      const res = await fetch(bundleUrl, { signal: AbortSignal.timeout(45000) });
      if (!res.ok) {
        setDownloadError(
          'No se pudieron reunir las partes originales. Descarga cada parte desde la lista de abajo.'
        );
        return;
      }
      const blob = await res.blob();
      if (blob.size > 500 && triggerBlobDownload(`${slug}.pdf`, blob)) {
        setDownloaded(true);
        setTimeout(() => setDownloaded(false), 1800);
      } else {
        setDownloadError(
          'No se pudo completar la descarga del PDF original. Intenta por partes individuales.'
        );
      }
    } catch {
      setDownloadError(
        'Tiempo de espera agotado al descargar el PDF original de liturgiapapal.org.'
      );
    } finally {
      setDownloadingPdf(false);
    }
  };

  const mainButtonLabel =
    attachments.length === 1
      ? 'Descargar PDF original'
      : attachments.length > 10
        ? 'Descargar parte actual'
        : `Descargar PDF completo (${attachments.length} partes)`;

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
          <SectionEmblemHeader
            symbol="ritualCross"
            kicker="07 · Rituale Romanum · PDFs Originales"
            title="Rituales y Libros Litúrgicos"
          >
            <p className="mt-2 text-base text-[#5A5046] max-w-2xl">
              Todos los documentos de esta sección corresponden a los archivos PDF originales sin
              modificar de{' '}
              <a
                href="https://liturgiapapal.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9E1C20] font-medium underline underline-offset-4"
              >
                liturgiapapal.org
              </a>
              , listos para previsualizar y descargar.
            </p>
          </SectionEmblemHeader>

          <button
            type="button"
            onClick={onRefreshCatalog}
            disabled={catalogLoading}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#1C1815] bg-[#FCFBF7] hover:bg-[#F3EEE3] border border-[#D4C7B2] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 self-start no-print"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-[#9E1C20] ${catalogLoading ? 'animate-spin' : ''}`}
            />
            <span>{catalogLoading ? 'Actualizando índice...' : 'Sincronizar catálogo'}</span>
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

        {/* Two-column Ritual PDF Index + Preview/Download Workspace */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Index Column */}
          <aside className="lg:col-span-4 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm overflow-hidden no-print">
            <div className="px-5 py-4 border-b border-[#DFD5C3] bg-[#9E1C20] text-[#FCFBF7] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#E6C57A]" />
                <span className="font-serif text-lg font-semibold tracking-wide">
                  Índice de Documentos
                </span>
              </div>
              <span className="font-mono text-xs text-[#F3EEE3] tabular-nums">
                {visibleList.length}
              </span>
            </div>

            <div className="p-3 border-b border-[#DFD5C3] bg-[#F8F5EE]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#5A5046] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar ritual o libro..."
                  aria-label="Buscar ritual o libro litúrgico"
                  className="w-full h-9 pl-8 pr-3 text-xs bg-[#FCFBF7] border border-[#D4C7B2] rounded-sm text-[#1C1815] placeholder:text-[#8A7D70] focus:outline-none focus:border-[#9E1C20]"
                />
              </div>
            </div>

            <ul className="divide-y divide-[#DFD5C3]/70 max-h-[680px] overflow-y-auto">
              {visibleList.length === 0 ? (
                <li className="px-5 py-8 text-center text-xs text-[#5A5046]">
                  No se encontraron documentos con ese filtro.
                </li>
              ) : (
                visibleList.map((item, idx) => {
                  const isSelected = item.url === selectedRitualUrl;
                  const partCount = item.pdfAttachments?.length ?? 1;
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
                          <div className="min-w-0 flex-1">
                            <p
                              className={`font-serif text-base leading-snug ${
                                isSelected
                                  ? 'font-semibold text-[#9E1C20]'
                                  : 'font-medium text-[#1C1815]'
                              }`}
                            >
                              {item.title}
                            </p>
                            <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-[#5A5046]">
                              <span>{item.category}</span>
                              <span className="inline-flex items-center gap-1 font-mono text-[#9E1C20] shrink-0">
                                <FileText className="w-3 h-3" />
                                {partCount === 1 ? 'PDF' : `${partCount} partes`}
                              </span>
                            </div>
                          </div>
                        </div>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </aside>

          {/* Right PDF Preview & Download Workspace (no extracted HTML text) */}
          <div className="lg:col-span-8 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#9E1C20]/30">
              <div className="flex items-center gap-2.5">
                <CatholicEmblem
                  name={RITUAL_CATEGORY_EMBLEMS[currentCategory]}
                  className="w-7 h-7"
                />
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  {currentCategory}
                </p>
              </div>
              <a
                href={currentSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A5046] hover:text-[#9E1C20] underline underline-offset-4 whitespace-nowrap"
              >
                <span>Ver en Liturgia Papal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1815] leading-tight">
              {currentTitle}
            </h2>

            {/* Primary Actions: Preview & Download Original PDF ONLY */}
            <div className="mt-5 flex flex-wrap items-center gap-3 no-print">
              <button
                type="button"
                onClick={() => setPreviewOpen((prev) => !prev)}
                disabled={!activeAttachment}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-[#1C1815] bg-[#F3EEE3] hover:bg-[#EAE1D0] border border-[#D4C7B2] rounded-sm cursor-pointer disabled:opacity-50 whitespace-nowrap"
              >
                {previewOpen ? (
                  <>
                    <EyeOff className="w-4 h-4 text-[#9E1C20]" />
                    <span>Ocultar vista previa</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 text-[#9E1C20]" />
                    <span>Previsualizar PDF</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadMain}
                disabled={downloadingPdf || attachments.length === 0}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-[#FCFBF7] bg-[#9E1C20] hover:bg-[#7D1418] rounded-sm cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                {downloaded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>PDF descargado</span>
                  </>
                ) : downloadingPdf ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Descargando PDF original...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>{mainButtonLabel}</span>
                  </>
                )}
              </button>
            </div>

            {downloadError && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#9E1C20]">
                {downloadError}
              </p>
            )}

            {/* Multi-part Selector (when book consists of several original PDF files) */}
            {attachments.length > 1 && (
              <div className="mt-6 border border-[#DFD5C3] bg-[#F8F5EE] rounded-sm p-4 no-print">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#DFD5C3]">
                  <p className="text-xs font-semibold text-[#1C1815]">
                    Partes originales del libro ({attachments.length})
                  </p>
                  <span className="text-[11px] text-[#5A5046]">
                    Elige una parte para previsualizar o descargar
                  </span>
                </div>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
                  {attachments.map((att, idx) => {
                    const isActive = activeAttachment?.url === att.url;
                    const isBusy = downloadingPartUrl === att.url;
                    return (
                      <li
                        key={att.url}
                        className={`flex items-center justify-between gap-2 bg-[#FCFBF7] border rounded-sm px-3 py-2 ${
                          isActive ? 'border-[#9E1C20] bg-[#F3EEE3]/70' : 'border-[#DFD5C3]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setActiveAttachment(att);
                            setPreviewOpen(true);
                          }}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <span className="text-[11px] font-mono text-[#9E1C20] mr-1.5 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span
                            className={`text-xs leading-snug ${
                              isActive ? 'font-semibold text-[#9E1C20]' : 'font-medium text-[#1C1815]'
                            }`}
                          >
                            {att.title}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadPart(att)}
                          disabled={isBusy}
                          aria-label={`Descargar ${att.title}`}
                          title={`Descargar ${att.title}`}
                          className="inline-flex items-center justify-center w-7 h-7 text-[#9E1C20] hover:bg-[#F3EEE3] border border-[#D4C7B2] rounded-sm shrink-0 cursor-pointer disabled:opacity-50"
                        >
                          {isBusy ? (
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Real Canvas Original PDF Preview */}
            {previewOpen && activeAttachment && (
              <div className="mt-6">
                <PdfOriginalViewer
                  title={activeAttachment.title}
                  pdfUrl={activeAttachment.url}
                  filenameBase={
                    attachments.length === 1
                      ? currentTitle
                      : `${currentTitle}-${activeAttachment.title}`
                  }
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
