import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';
import type { NewsCategory, NewsItem } from '../types/liturgy';
import { SafeImage } from './SafeImage';
import {
  CatholicEmblem,
  SectionEmblemHeader,
  type CatholicSymbolName,
} from './CatholicEmblems';

const NEWS_CATEGORY_EMBLEMS: Record<Exclude<NewsCategory, 'Todas'>, CatholicSymbolName> = {
  Vaticano: 'papalKeys',
  'Iglesia en el Mundo': 'globeCross',
  CEM: 'guadalupeRose',
  México: 'trefoilCross',
  'Veracruz Puerto': 'liturgicalSun',
};

interface NewsSectionProps {
  news: NewsItem[];
  categoryFilter: NewsCategory;
  onCategoryChange: (cat: NewsCategory) => void;
  onRefreshLiveNews: () => void;
  newsLoading: boolean;
  newsError: string | null;
  onBackHome: () => void;
}

const NEWS_TABS: NewsCategory[] = [
  'Todas',
  'Vaticano',
  'Iglesia en el Mundo',
  'CEM',
  'México',
  'Veracruz Puerto',
];

const ORDERED_CATEGORIES: Array<Exclude<NewsCategory, 'Todas'>> = [
  'Vaticano',
  'Iglesia en el Mundo',
  'CEM',
  'México',
  'Veracruz Puerto',
];

const CATEGORY_SUBTITLES: Record<Exclude<NewsCategory, 'Todas'>, string> = {
  Vaticano: 'Santa Sede, Papa y dicasterios romanos — 5 noticias principales',
  'Iglesia en el Mundo': 'Iglesia universal, diócesis y misión — 5 noticias principales',
  CEM: 'Conferencia del Episcopado Mexicano y vida eclesial en México — 5 noticias principales',
  México: 'Actualidad nacional de México (economía, sociedad, legislación e infraestructura) — 5 noticias principales',
  'Veracruz Puerto': 'Actualidad local de Veracruz puerto y zona conurbada — 5 noticias principales',
};

const CATEGORY_FALLBACK_IMAGES: Record<Exclude<NewsCategory, 'Todas'>, string> = {
  Vaticano: '/images/news_vatican_basilica_1797355525027.jpg',
  'Iglesia en el Mundo': '/images/hero_liturgy_altar_1797355524288.jpg',
  CEM: '/images/news_mexico_basilica_1797355525921.jpg',
  México: '/images/news_mexico_basilica_1797355525921.jpg',
  'Veracruz Puerto': '/images/news_mexico_basilica_1797355525921.jpg',
};

function isLikelyPortraitDocument(url: string): boolean {
  return /cem\.org\.mx.*(?:captura|comunicado|mensaje|carta)/i.test(url);
}

const NewsCard: React.FC<{ item: NewsItem; index: number }> = ({ item, index }) => {
  const numLabel = String(index + 1).padStart(2, '0');
  const fallbackSrc = CATEGORY_FALLBACK_IMAGES[item.category];
  const imgSrc = item.imagePath || fallbackSrc;
  const [isPortrait, setIsPortrait] = useState(() =>
    isLikelyPortraitDocument(imgSrc)
  );

  const handleDimensions = ({ width, height }: { width: number; height: number }) => {
    if (width > 0 && height > width * 1.15) {
      setIsPortrait(true);
    }
  };

  const imageFitClass = isPortrait
    ? 'w-full h-full object-contain p-2 bg-[#F3EEE3]'
    : 'w-full h-full object-cover object-top';

  if (index === 0) {
    return (
      <article className="bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 md:col-span-2">
        <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:min-h-[280px] overflow-hidden bg-[#F3EEE3] border-b lg:border-b-0 lg:border-r border-[#DFD5C3]">
          <SafeImage
            src={imgSrc}
            fallbackSrc={fallbackSrc}
            alt={item.imageAlt || item.title}
            className={imageFitClass}
            fallbackTitle={item.category}
            loading="eager"
            onDimensions={handleDimensions}
          />
        </div>
        <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5A5046]">
              <span className="font-mono text-[#7C7062]">{numLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#9E1C20]">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.date}</span>
              <span aria-hidden="true">·</span>
              <span>{item.sourceName}</span>
            </div>

            <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1815] leading-snug">
              {item.title}
            </h3>

            <ul className="mt-4 space-y-2.5 text-sm text-[#1C1815] leading-relaxed list-disc pl-5">
              {item.bullets.map((bullet, bIdx) => (
                <li key={`${item.id}-b-${bIdx}`}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-[#DFD5C3]/80 flex items-center justify-between gap-4">
            <span className="text-xs text-[#5A5046]">Fuente oficial de referencia</span>
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Leer en {item.sourceName}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm overflow-hidden flex flex-col justify-between">
      <div>
        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F3EEE3] border-b border-[#DFD5C3]">
          <SafeImage
            src={imgSrc}
            fallbackSrc={fallbackSrc}
            alt={item.imageAlt || item.title}
            className={imageFitClass}
            fallbackTitle={item.category}
            loading="lazy"
            onDimensions={handleDimensions}
          />
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5A5046]">
            <span className="font-mono text-[#7C7062]">{numLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#9E1C20]">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.date}</span>
            <span aria-hidden="true">·</span>
            <span>{item.sourceName}</span>
          </div>

          <h3 className="mt-2.5 font-serif text-xl sm:text-2xl font-semibold text-[#1C1815] leading-snug">
            {item.title}
          </h3>

          <ul className="mt-4 space-y-2 text-sm text-[#1C1815] leading-relaxed list-disc pl-5">
            {item.bullets.map((bullet, bIdx) => (
              <li key={`${item.id}-b-${bIdx}`}>{bullet}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-6 mb-6 pt-4 border-t border-[#DFD5C3]/80 flex items-center justify-between gap-4">
        <span className="text-xs text-[#5A5046]">Fuente de referencia</span>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          <span>Leer en {item.sourceName}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
};

export const NewsSection: React.FC<NewsSectionProps> = ({
  news,
  categoryFilter,
  onCategoryChange,
  onRefreshLiveNews,
  newsLoading,
  newsError,
  onBackHome,
}) => {
  const categoriesToRender =
    categoryFilter === 'Todas'
      ? ORDERED_CATEGORIES
      : [categoryFilter];

  return (
    <section id="noticias" className="py-10 sm:py-14">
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

        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C3]">
          <SectionEmblemHeader
            symbol="mitreStaff"
            kicker="08 · Actualidad Eclesial, Nacional y Local"
            title="Noticias del Vaticano, Iglesia, CEM, México y Veracruz Puerto"
            subtitle="Las noticias más relevantes de cada ámbito con su fotografía correspondiente, puntos concretos y enlaces directos a Vatican News, EWTN News (ACI Prensa), CEM, prensa nacional, XEU Noticias e Imagen de Veracruz."
          >
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5A5046]">
              <span className="font-semibold text-[#9E1C20]">Fuentes conectadas:</span>
              <a
                href="https://www.vaticannews.va/es.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9E1C20]"
              >
                Vatican News
              </a>
              <a
                href="https://www.ewtnnews.com/es?redirectedfrom=aci-prensa"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9E1C20]"
              >
                EWTN News · ACI Prensa
              </a>
              <a
                href="https://www.cem.org.mx/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9E1C20]"
              >
                CEM México
              </a>
              <a
                href="https://www.eluniversal.com.mx/nacion/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9E1C20]"
              >
                El Universal
              </a>
              <a
                href="https://xeu.mx/veracruz"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9E1C20]"
              >
                XEU Noticias
              </a>
              <a
                href="https://imagendeveracruz.mx/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9E1C20]"
              >
                Imagen de Veracruz
              </a>
              <a
                href="https://veracruz.quadratin.com.mx/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9E1C20]"
              >
                Quadratín Veracruz
              </a>
              <a
                href="https://formato7.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#9E1C20]"
              >
                Formato 7
              </a>
            </div>
          </SectionEmblemHeader>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Filtrar noticias por ámbito"
              className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-[#EFE9DC] border border-[#DFD5C3] rounded-sm"
            >
              {NEWS_TABS.map((tab) => {
                const isActive = categoryFilter === tab;
                const count =
                  tab === 'Todas'
                    ? news.length
                    : news.filter((item) => item.category === tab).length;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onCategoryChange(tab)}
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

            <button
              type="button"
              onClick={onRefreshLiveNews}
              disabled={newsLoading}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#1C1815] bg-[#FCFBF7] hover:bg-[#F3EEE3] border border-[#D4C7B2] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#9E1C20] ${newsLoading ? 'animate-spin' : ''}`} />
              <span>
                {newsLoading ? 'Actualizando...' : 'Actualizar noticias'}
              </span>
            </button>
          </div>
        </div>

        {newsError && (
          <div
            role="alert"
            className="mt-6 p-4 border border-[#9E1C20]/40 bg-[#F9EDED] text-[#7D1418] text-sm rounded-sm"
          >
            {newsError}
          </div>
        )}

        <div className="mt-8 space-y-12">
          {categoriesToRender.map((category) => {
            const categoryItems = news.filter((item) => item.category === category);
            return (
              <div key={category} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#DFD5C3]">
                  <div className="flex items-center gap-3">
                    <CatholicEmblem
                      name={NEWS_CATEGORY_EMBLEMS[category]}
                      className="w-8 h-8"
                    />
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1815]">
                      {category === 'México' ? 'México — Noticias Generales del País' : category}
                    </h2>
                  </div>
                  <p className="text-xs text-[#9E1C20] font-medium">
                    {CATEGORY_SUBTITLES[category]}
                  </p>
                </div>

                {categoryItems.length === 0 ? (
                  <div className="p-8 bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm text-center text-sm text-[#5A5046]">
                    No hay noticias disponibles en esta categoría.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {categoryItems.map((item, idx) => (
                      <NewsCard key={item.id} item={item} index={idx} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
