import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, RefreshCw } from 'lucide-react';
import type { AngelusEntry, LiturgicalDayInfo } from '../types/liturgy';
import { SafeImage } from './SafeImage';
import { CatholicEmblem, SectionEmblemHeader } from './CatholicEmblems';

interface AngelusSectionProps {
  day: LiturgicalDayInfo;
  entries: AngelusEntry[];
  onRefreshLiveAngelus: () => void;
  angelusLoading: boolean;
  angelusError: string | null;
  onBackHome: () => void;
}

export const AngelusSection: React.FC<AngelusSectionProps> = ({
  day,
  entries,
  onRefreshLiveAngelus,
  angelusLoading,
  angelusError,
  onBackHome,
}) => {
  const isEasterSeason = day.season === 'Pascua' || day.season === 'Tiempo Pascual';
  const [prayerMode, setPrayerMode] = useState<'angelus' | 'regina'>(
    isEasterSeason ? 'regina' : 'angelus'
  );

  const featured = entries[0];
  const recent = entries.slice(1);
  const fallbackBasilica = '/images/news_vatican_basilica_1797355525027.jpg';

  return (
    <section id="angelus" className="py-10 sm:py-14">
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

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFD5C3]">
          <SectionEmblemHeader
            symbol="marianMonogram"
            kicker={`04 · Palabra del Santo Padre · ${day.formattedDate}`}
            title={isEasterSeason ? 'Regina Caeli del Papa' : 'Ángelus del Papa'}
            subtitle="Síntesis por puntos concretos de la alocución papal dominical y festiva en la Plaza de San Pedro para la fecha seleccionada, acompañada de fotografía y oración mariana del mediodía."
          />

          <button
            type="button"
            onClick={onRefreshLiveAngelus}
            disabled={angelusLoading}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-medium text-[#1C1815] bg-[#FCFBF7] hover:bg-[#F3EEE3] border border-[#D4C7B2] rounded-sm transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 self-start"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-[#9E1C20] ${angelusLoading ? 'animate-spin' : ''}`} />
            <span>
              {angelusLoading ? 'Consultando Santa Sede...' : 'Actualizar palabra del Papa'}
            </span>
          </button>
        </div>

        {featured && (
          <div className="mt-5 px-4 py-2.5 border border-[#DFD5C3] bg-[#F3EEE3] rounded-sm text-xs text-[#5A5046] flex flex-wrap items-center justify-between gap-2">
            <span>
              {featured.isExactDateMatch ? (
                <>
                  <strong className="text-[#9E1C20]">Fecha exacta:</strong>{' '}
                  {featured.isReginaCaeli ? 'Regina Caeli' : 'Ángelus'} pronunciado el{' '}
                  {featured.dateLabel}.
                </>
              ) : featured.dateCompact ? (
                <>
                  <strong className="text-[#9E1C20]">Última alocución hasta el {day.formattedDate}:</strong>{' '}
                  {featured.isReginaCaeli ? 'Regina Caeli' : 'Ángelus'} del {featured.dateLabel} (los días feriales no hay Ángelus papal salvo solemnidades).
                </>
              ) : (
                <>
                  Mostrando {featured.isReginaCaeli ? 'Regina Caeli' : 'Ángelus'} correspondiente a {day.formattedDate}.
                </>
              )}
            </span>
            {angelusLoading && (
              <span className="italic text-[#9E1C20]">Sincronizando con vatican.va...</span>
            )}
          </div>
        )}

        {angelusError && (
          <div
            role="alert"
            className="mt-6 p-4 border border-[#9E1C20]/40 bg-[#F9EDED] text-[#7D1418] text-sm rounded-sm"
          >
            {angelusError}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Papal Angelus Synthesis Column */}
          <div className="lg:col-span-8 space-y-8">
            {featured && (
              <article className="bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm overflow-hidden">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F3EEE3] border-b border-[#DFD5C3]">
                  <SafeImage
                    key={`${featured.id}-${featured.imageUrl || 'default'}`}
                    src={featured.imageUrl || fallbackBasilica}
                    fallbackSrc={fallbackBasilica}
                    alt={
                      featured.imageAlt ||
                      `${featured.popeName} durante el ${
                        featured.isReginaCaeli ? 'Regina Caeli' : 'Ángelus'
                      } (${featured.dateLabel})`
                    }
                    className="w-full h-full object-cover"
                    fallbackTitle={featured.title}
                  />
                </div>
                {featured.imageAlt && (
                  <p className="px-6 pt-3 text-xs italic text-[#5A5046]">
                    {featured.imageAlt}
                  </p>
                )}

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5A5046]">
                        <span className="font-semibold text-[#9E1C20]">
                          {featured.isReginaCaeli ? 'Regina Caeli' : 'Ángelus'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{featured.dateLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featured.popeName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{featured.liturgicalOccasion}</span>
                      </div>

                      <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1815] leading-snug">
                        {featured.title}
                      </h2>
                    </div>
                    <CatholicEmblem name="papalKeys" className="w-9 h-9 hidden sm:block" />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Síntesis en puntos concretos
                    </p>
                    <ul className="mt-3 space-y-2.5 text-base text-[#1C1815] leading-relaxed list-disc pl-5">
                      {featured.summaryBullets.map((bullet, idx) => (
                        <li key={`${featured.id}-b-${idx}`}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  <blockquote className="py-3 border-t border-b border-[#DFD5C3] font-serif italic text-lg text-[#1C1815] leading-relaxed">
                    {featured.keyQuote}
                  </blockquote>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#5A5046]">
                      <span className="font-semibold text-[#9E1C20]">Intención / Llamado: </span>
                      {featured.prayerIntention}
                    </p>
                    <a
                      href={featured.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <span>Leer en {featured.sourceName}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            )}

            {recent.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-[#1C1815]">
                  Síntesis de entregas recientes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recent.map((entry) => (
                    <article
                      key={entry.id}
                      className="bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5A5046]">
                          <span className="font-semibold text-[#9E1C20]">{entry.dateLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{entry.liturgicalOccasion}</span>
                        </div>

                        <h3 className="mt-2 font-serif text-xl font-semibold text-[#1C1815] leading-snug">
                          {entry.title}
                        </h3>

                        <ul className="mt-3 space-y-2 text-sm text-[#5A5046] leading-relaxed list-disc pl-5">
                          {entry.summaryBullets.map((b, i) => (
                            <li key={`${entry.id}-b-${i}`}>{b}</li>
                          ))}
                        </ul>

                        <p className="mt-4 pt-3 border-t border-[#DFD5C3]/70 font-serif italic text-base text-[#1C1815]">
                          {entry.keyQuote}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#DFD5C3]/70 flex items-center justify-between gap-3">
                        <span className="text-xs text-[#5A5046]">{entry.sourceName}</span>
                        <a
                          href={entry.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          <span>Fuente</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar: Traditional Midday Angelus / Regina Caeli Prayer + Vatican Links */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#FCFBF7] border border-[#DFD5C3] border-t-2 border-t-[#9E1C20] rounded-sm p-6">
              <div className="space-y-3 pb-4 border-b border-[#DFD5C3]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                      Oración del Mediodía
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1815]">
                      {prayerMode === 'angelus' ? 'El Ángelus' : 'Regina Caeli'}
                    </h2>
                  </div>
                  <CatholicEmblem name="fleurDeLis" className="w-8 h-8" />
                </div>

                <div
                  role="tablist"
                  aria-label="Seleccionar oración mariana del mediodía"
                  className="inline-flex items-center gap-1 p-1 bg-[#EFE9DC] border border-[#DFD5C3] rounded-sm"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={prayerMode === 'angelus'}
                    onClick={() => setPrayerMode('angelus')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm cursor-pointer whitespace-nowrap shrink-0 ${
                      prayerMode === 'angelus'
                        ? 'bg-[#FCFBF7] text-[#9E1C20] border border-[#D4C7B2] font-semibold'
                        : 'text-[#5A5046] hover:text-[#1C1815]'
                    }`}
                  >
                    Ángelus
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={prayerMode === 'regina'}
                    onClick={() => setPrayerMode('regina')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm cursor-pointer whitespace-nowrap shrink-0 ${
                      prayerMode === 'regina'
                        ? 'bg-[#FCFBF7] text-[#9E1C20] border border-[#D4C7B2] font-semibold'
                        : 'text-[#5A5046] hover:text-[#1C1815]'
                    }`}
                  >
                    Regina Caeli
                  </button>
                </div>
              </div>

              {prayerMode === 'angelus' ? (
                <div className="mt-4 space-y-3 text-base font-serif text-[#1C1815] leading-relaxed">
                  <p>
                    <strong className="text-[#9E1C20]">V/.</strong> El ángel del Señor anunció a María.
                    <br />
                    <strong className="text-[#9E1C20]">R/.</strong> Y concibió por obra del Espíritu Santo.
                    <br />
                    <span className="italic text-sm text-[#5A5046]">(Dios te salve, María...)</span>
                  </p>
                  <p>
                    <strong className="text-[#9E1C20]">V/.</strong> He aquí la esclava del Señor.
                    <br />
                    <strong className="text-[#9E1C20]">R/.</strong> Hágase en mí según tu palabra.
                    <br />
                    <span className="italic text-sm text-[#5A5046]">(Dios te salve, María...)</span>
                  </p>
                  <p>
                    <strong className="text-[#9E1C20]">V/.</strong> Y el Verbo se hizo carne.
                    <br />
                    <strong className="text-[#9E1C20]">R/.</strong> Y habitó entre nosotros.
                    <br />
                    <span className="italic text-sm text-[#5A5046]">(Dios te salve, María...)</span>
                  </p>
                  <p>
                    <strong className="text-[#9E1C20]">V/.</strong> Ruega por nosotros, santa Madre de Dios.
                    <br />
                    <strong className="text-[#9E1C20]">R/.</strong> Para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo.
                  </p>
                  <div className="pt-3 border-t border-[#DFD5C3]">
                    <p className="text-xs font-sans font-semibold uppercase tracking-widest text-[#9E1C20] mb-1">
                      Oremos
                    </p>
                    <p className="text-base text-[#1C1815] leading-relaxed">
                      Derrama, Señor, tu gracia sobre nuestros corazones, para que cuantos hemos conocido por el anuncio del ángel la encarnación de tu Hijo Jesucristo, por su pasión y su cruz seamos llevados a la gloria de la resurrección. Por el mismo Jesucristo nuestro Señor. Amén.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-3 text-base font-serif text-[#1C1815] leading-relaxed">
                  <p>
                    <strong className="text-[#9E1C20]">V/.</strong> Reina del cielo, alégrate, aleluya.
                    <br />
                    <strong className="text-[#9E1C20]">R/.</strong> Porque el Señor, a quien mereciste llevar, aleluya.
                  </p>
                  <p>
                    <strong className="text-[#9E1C20]">V/.</strong> Resucitó, según su palabra, aleluya.
                    <br />
                    <strong className="text-[#9E1C20]">R/.</strong> Ruega al Señor por nosotros, aleluya.
                  </p>
                  <p>
                    <strong className="text-[#9E1C20]">V/.</strong> Gózate y alégrate, Virgen María, aleluya.
                    <br />
                    <strong className="text-[#9E1C20]">R/.</strong> Porque verdaderamente ha resucitado el Señor, aleluya.
                  </p>
                  <div className="pt-3 border-t border-[#DFD5C3]">
                    <p className="text-xs font-sans font-semibold uppercase tracking-widest text-[#9E1C20] mb-1">
                      Oremos
                    </p>
                    <p className="text-base text-[#1C1815] leading-relaxed">
                      Oh Dios, que por la resurrección de tu Hijo, nuestro Señor Jesucristo, te dignaste dar la alegría al mundo, concédenos que, por su Madre, la Virgen María, alcancemos los gozos de la vida eterna. Por el mismo Jesucristo nuestro Señor. Amén.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-[#FCFBF7] border border-[#DFD5C3] rounded-sm p-6">
              <div className="flex items-center gap-2.5">
                <CatholicEmblem name="papalKeys" className="w-6 h-6" />
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9E1C20]">
                  Fuentes oficiales del Santo Padre
                </h3>
              </div>
              <ul className="mt-4 space-y-3 divide-y divide-[#DFD5C3]/70">
                <li className="pt-1">
                  <a
                    href="https://www.vatican.va/content/leo-xiv/es/angelus.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 text-sm font-medium text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4"
                  >
                    <span>Santa Sede — Ángelus del Papa</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#7C7062]" />
                  </a>
                  <p className="text-xs text-[#5A5046] mt-0.5">Archivo oficial de Ángelus y audiencias</p>
                </li>
                <li className="pt-3">
                  <a
                    href="https://www.vaticannews.va/es/papa.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 text-sm font-medium text-[#1C1815] hover:text-[#9E1C20] underline underline-offset-4"
                  >
                    <span>Vatican News — El Papa</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#7C7062]" />
                  </a>
                  <p className="text-xs text-[#5A5046] mt-0.5">Crónica, fotografías y texto íntegro en español</p>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
