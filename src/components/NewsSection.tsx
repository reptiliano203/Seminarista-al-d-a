import React from 'react';
import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';
import type { NewsCategory, NewsItem } from '../types/liturgy';
import { SafeImage } from './SafeImage';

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
];

const ORDERED_CATEGORIES: Array<Exclude<NewsCategory, 'Todas'>> = [
  'Vaticano',
  'Iglesia en el Mundo',
  'CEM',
  'México',
];

const CATEGORY_SUBTITLES: Record<Exclude<NewsCategory, 'Todas'>, string> = {
  Vaticano: 'Santa Sede, Papa y dicasterios romanos — 5 noticias principales',
  'Iglesia en el Mundo': 'Iglesia universal, diócesis y misión — 5 noticias principales',
  CEM: 'Conferencia del Episcopado Mexicano y vida eclesial en México — 5 noticias principales',
  México: 'Actualidad nacional de México (economía, sociedad, legislación e infraestructura) — 5 noticias principales',
};

const NewsCard: React.FC<{ item: NewsItem; index: number }> = ({ item, index }) => {
  const numLabel = String(index + 1).padStart(2, '0');
  const hasPhoto = Boolean(item.imagePath);

  if (hasPhoto && item.imagePath) {
    return (
      <article className="bg-white border border-stone-200 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 md:col-span-2">
        <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto overflow-hidden bg-stone-100 border-b lg:border-b-0 lg:border-r border-stone-200">
          <SafeImage
            src={item.imagePath}
            alt={item.imageAlt || item.title}
            className="w-full h-full object-cover"
            fallbackTitle={item.category}
          />
        </div>
        <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
              <span className="font-mono text-stone-400">{numLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-stone-900">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.date}</span>
              <span aria-hidden="true">·</span>
              <span>{item.sourceName}</span>
            </div>

            <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-stone-950 leading-snug">
              {item.title}
            </h3>

            <ul className="mt-4 space-y-2.5 text-sm text-stone-700 leading-relaxed list-disc pl-5">
              {item.bullets.map((bullet, bIdx) => (
                <li key={`${item.id}-b-${bIdx}`}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-4">
            <span className="text-xs text-stone-500">Fuente oficial de referencia</span>
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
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
    <article className="bg-white border border-stone-200 rounded-sm p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-x-2 text-xs text-stone-500">
          <span className="font-mono text-stone-400">{numLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-stone-900">{item.category}</span>
          <span aria-hidden="true">·</span>
          <span>{item.date}</span>
          <span aria-hidden="true">·</span>
          <span>{item.sourceName}</span>
        </div>

        <h3 className="mt-2.5 font-serif text-2xl font-semibold text-stone-950 leading-snug">
          {item.title}
        </h3>

        <ul className="mt-4 space-y-2 text-sm text-stone-700 leading-relaxed list-disc pl-5">
          {item.bullets.map((bullet, bIdx) => (
            <li key={`${item.id}-b-${bIdx}`}>{bullet}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-4">
        <span className="text-xs text-stone-500">Fuente de referencia</span>
        <a
          href={item.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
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
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 hover:text-stone-950 underline underline-offset-4 cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al resumen general</span>
          </button>
        </div>

        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-stone-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-500">
              05 · Actualidad Eclesial y Nacional
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-950">
              Noticias del Vaticano, Iglesia, CEM y México
            </h1>
            <p className="mt-2 text-sm text-stone-600 max-w-2xl">
              Las 5 noticias más relevantes de cada categoría en puntos concretos y enlaces directos. Las noticias de México cubren el acontecer nacional general, completamente independiente de la CEM.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Filtrar noticias por ámbito"
              className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded-md"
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
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-950'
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
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-stone-800 bg-white hover:bg-stone-50 border border-stone-300 rounded-md transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${newsLoading ? 'animate-spin' : ''}`} />
              <span>
                {newsLoading ? 'Actualizando...' : 'Actualizar en vivo (IA)'}
              </span>
            </button>
          </div>
        </div>

        {newsError && (
          <div
            role="alert"
            className="mt-6 p-4 border border-rose-200 bg-rose-50/70 text-rose-900 text-sm rounded-md"
          >
            {newsError}
          </div>
        )}

        <div className="mt-8 space-y-12">
          {categoriesToRender.map((category) => {
            const categoryItems = news.filter((item) => item.category === category);
            return (
              <div key={category} className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-stone-200">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-950">
                    {category === 'México' ? 'México — Noticias Generales del País' : category}
                  </h2>
                  <p className="text-xs text-stone-500">
                    {CATEGORY_SUBTITLES[category]}
                  </p>
                </div>

                {categoryItems.length === 0 ? (
                  <div className="p-8 bg-white border border-stone-200 rounded-sm text-center text-sm text-stone-500">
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
