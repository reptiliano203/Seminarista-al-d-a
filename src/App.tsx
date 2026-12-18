import React, { useEffect, useMemo, useState } from 'react';
import {
  adaptMonicionesLocally,
  buildDailyLiturgyBundle,
  buildEuchologyForDay,
  buildHourPreparation,
  formatIsoDate,
  formatPreparationAsText,
  selectSacredArtworkForDay,
} from './lib/liturgyEngine';
import { mergeSantoralLists } from './lib/santoralParser';
import type {
  AngelusEntry,
  AppRoute,
  CanonicalHour,
  CelebrationRank,
  DailyReadings,
  EuchologySet,
  LiveReadingsResponse,
  LiveSantoralResponse,
  MonicionesSet,
  NewsCategory,
  NewsItem,
  PatristicReflection,
  ReadingsSourceId,
  SacredArtwork,
  SaintEntry,
  SavedPreparation,
  TraditionFilter,
} from './types/liturgy';
import { Header } from './components/Header';
import { LiturgicalHero } from './components/LiturgicalHero';
import { LiturgyHoursWorkbench } from './components/LiturgyHoursWorkbench';
import { ReadingsSection } from './components/ReadingsSection';
import { SantoralSection } from './components/SantoralSection';
import { AngelusSection } from './components/AngelusSection';
import { ReflectionsAndJaculatorias } from './components/ReflectionsAndJaculatorias';
import { MonicionesSection } from './components/MonicionesSection';
import { NewsSection } from './components/NewsSection';
import { SavedPreparationsDrawer } from './components/SavedPreparationsDrawer';

const STORAGE_KEY_PREPS = 'seminarista_al_dia_preparations_v1';
const STORAGE_KEY_JAC = 'seminarista_al_dia_jaculatoria_v1';

const VALID_ROUTES: AppRoute[] = [
  'inicio',
  'liturgia',
  'lecturas',
  'santoral',
  'angelus',
  'reflexiones',
  'moniciones',
  'noticias',
];

function parseRouteFromHash(): AppRoute {
  try {
    const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    if (!raw || raw === 'inicio') return 'inicio';
    if ((VALID_ROUTES as string[]).includes(raw)) {
      return raw as AppRoute;
    }
    return 'inicio';
  } catch {
    return 'inicio';
  }
}

function readSavedPreparations(): SavedPreparation[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PREPS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedPreparation[]) : [];
  } catch {
    return [];
  }
}

const MOBILE_TABS: Array<{ route: AppRoute; label: string }> = [
  { route: 'inicio', label: 'Inicio' },
  { route: 'liturgia', label: 'Liturgia' },
  { route: 'lecturas', label: 'Lecturas' },
  { route: 'santoral', label: 'Santoral' },
  { route: 'angelus', label: 'Ángelus' },
  { route: 'reflexiones', label: 'Reflexiones' },
  { route: 'moniciones', label: 'Moniciones' },
  { route: 'noticias', label: 'Noticias' },
];

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() => parseRouteFromHash());
  const [selectedDate, setSelectedDate] = useState<string>(() => formatIsoDate(new Date()));
  const bundle = useMemo(() => buildDailyLiturgyBundle(selectedDate), [selectedDate]);

  const [selectedRank, setSelectedRank] = useState<CelebrationRank>(bundle.day.defaultRank);
  const [selectedHour, setSelectedHour] = useState<CanonicalHour>('laudes');
  const [readingsVariant, setReadingsVariant] = useState<'feria' | 'propio_santo'>('feria');
  const [readingsSourceId, setReadingsSourceId] = useState<ReadingsSourceId>('vatican_news');
  const [liveReadings, setLiveReadings] = useState<DailyReadings | null>(null);
  const [liveEuchologyPatch, setLiveEuchologyPatch] = useState<Partial<EuchologySet> | null>(null);
  const [readingsSyncLoading, setReadingsSyncLoading] = useState(false);
  const [readingsSyncError, setReadingsSyncError] = useState<string | null>(null);
  const [readingsReloadNonce, setReadingsReloadNonce] = useState(0);

  // Live daily Santoral state
  const [liveSaints, setLiveSaints] = useState<SaintEntry[] | null>(null);
  const [saintsLoading, setSaintsLoading] = useState(false);
  const [saintsError, setSaintsError] = useState<string | null>(null);
  const [saintsSourceUrl, setSaintsSourceUrl] = useState<string | undefined>(undefined);
  const [saintsReloadNonce, setSaintsReloadNonce] = useState(0);

  const baseEuchology = useMemo(
    () => buildEuchologyForDay(bundle.day, selectedRank),
    [bundle.day, selectedRank]
  );
  const euchology = useMemo(
    () => (liveEuchologyPatch ? { ...baseEuchology, ...liveEuchologyPatch } : baseEuchology),
    [baseEuchology, liveEuchologyPatch]
  );

  const localArtwork = useMemo(
    () => selectSacredArtworkForDay(bundle.day, selectedRank),
    [bundle.day, selectedRank]
  );

  const [artworkOffset, setArtworkOffset] = useState(0);
  const [remoteArtwork, setRemoteArtwork] = useState<SacredArtwork | null>(null);
  const [artworkLoading, setArtworkLoading] = useState(false);

  const hourPrep = useMemo(
    () => buildHourPreparation(bundle.day, selectedHour, selectedRank, euchology),
    [bundle.day, selectedHour, selectedRank, euchology]
  );

  const [customPreces, setCustomPreces] = useState<string[]>(hourPrep.preces.intentions);
  const [customNotes, setCustomNotes] = useState<string>('');

  // Jaculatoria state
  const [selectedJacId, setSelectedJacId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_JAC) || 'jac-1';
    } catch {
      return 'jac-1';
    }
  });
  const [heroJacCopied, setHeroJacCopied] = useState(false);
  const [listJacCopiedId, setListJacCopiedId] = useState<string | null>(null);

  // Reflections state
  const [traditionFilter, setTraditionFilter] = useState<TraditionFilter>('Todas');
  const [reflections, setReflections] = useState<PatristicReflection[]>(bundle.reflections);
  const [reflectionsLoading, setReflectionsLoading] = useState(false);
  const [reflectionsError, setReflectionsError] = useState<string | null>(null);

  // Moniciones state
  const [occasion, setOccasion] = useState<string>('Celebración ferial ordinaria');
  const [customContext, setCustomContext] = useState<string>('');
  const [moniciones, setMoniciones] = useState<MonicionesSet>(bundle.defaultMoniciones);
  const [monicionesLoading, setMonicionesLoading] = useState(false);
  const [monicionesError, setMonicionesError] = useState<string | null>(null);
  const [monicionesCopied, setMonicionesCopied] = useState(false);

  // Live Liturgy grounding state
  const [liveLiturgyLoading, setLiveLiturgyLoading] = useState(false);
  const [liveLiturgySummary, setLiveLiturgySummary] = useState<string | null>(null);
  const [liveLiturgySources, setLiveLiturgySources] = useState<
    Array<{ url: string; title?: string }>
  >([]);
  const [liveLiturgyError, setLiveLiturgyError] = useState<string | null>(null);

  // News state
  const [newsCategory, setNewsCategory] = useState<NewsCategory>('Todas');
  const [newsItems, setNewsItems] = useState<NewsItem[]>(bundle.news);
  const [newsLoading, setNewsLoading] = useState(false);
  const [newsError, setNewsError] = useState<string | null>(null);

  // Angelus state
  const [angelusEntries, setAngelusEntries] = useState<AngelusEntry[]>(bundle.angelusEntries);
  const [angelusLoading, setAngelusLoading] = useState(false);
  const [angelusError, setAngelusError] = useState<string | null>(null);

  // Saved preparations state
  const [savedPreparations, setSavedPreparations] = useState<SavedPreparation[]>(() =>
    readSavedPreparations()
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [sheetCopied, setSheetCopied] = useState(false);
  const [drawerCopiedId, setDrawerCopiedId] = useState<string | null>(null);

  // Sync URL hash changes
  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (route: AppRoute) => {
    setCurrentRoute(route);
    const targetHash = route === 'inicio' ? '#/' : `#/${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Sync dependent defaults when date changes
  useEffect(() => {
    setSelectedRank(bundle.day.defaultRank);
    setReflections(bundle.reflections);
    setReflectionsError(null);
    setLiveLiturgySummary(null);
    setLiveLiturgySources([]);
    setLiveLiturgyError(null);
    setNewsItems(bundle.news);
    setAngelusEntries(bundle.angelusEntries);
    setAngelusError(null);
    const nextOccasion =
      bundle.day.defaultRank === 'solemnidad'
        ? 'Solemnidad'
        : bundle.day.defaultRank === 'fiesta'
          ? 'Fiesta importante'
          : 'Celebración ferial ordinaria';
    setOccasion(nextOccasion);
    const nextReadings =
      readingsVariant === 'feria' ? bundle.readingsFeria : bundle.readingsPropio;
    setMoniciones(adaptMonicionesLocally(bundle.day, nextReadings, nextOccasion, customContext));
  }, [bundle]);

  useEffect(() => {
    setArtworkOffset(0);
    setRemoteArtwork(null);
  }, [bundle.day.date, selectedRank]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setArtworkLoading(true);

    fetch('/api/artwork', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        date: bundle.day.date,
        celebrationTitle: bundle.day.celebrationTitle,
        season: bundle.day.season,
        weekdayName: bundle.day.weekdayName,
        rank: selectedRank,
        offset: artworkOffset,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { artwork?: SacredArtwork } | null) => {
        if (!active) return;
        if (data?.artwork?.imagePath) {
          setRemoteArtwork({
            ...data.artwork,
            fallbackImagePath: localArtwork.imagePath,
          });
        }
      })
      .catch(() => {
        // Keep local curated artwork seamlessly if offline or aborted
      })
      .finally(() => {
        if (active) setArtworkLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [
    bundle.day.date,
    bundle.day.celebrationTitle,
    bundle.day.season,
    bundle.day.weekdayName,
    selectedRank,
    artworkOffset,
    localArtwork.imagePath,
  ]);

  useEffect(() => {
    setCustomPreces(hourPrep.preces.intentions);
  }, [hourPrep.preces.intentions]);

  // Synchronize daily readings automatically with the selected date & source
  useEffect(() => {
    if (readingsVariant !== 'feria') {
      setLiveReadings(null);
      setLiveEuchologyPatch(null);
      setReadingsSyncLoading(false);
      setReadingsSyncError(null);
      return;
    }

    const controller = new AbortController();
    let active = true;
    setLiveReadings(null);
    setLiveEuchologyPatch(null);
    setReadingsSyncLoading(true);
    setReadingsSyncError(null);

    fetch('/api/readings/live', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        date: bundle.day.date,
        sourceId: readingsSourceId,
        celebrationTitle: bundle.day.celebrationTitle,
        season: bundle.day.season,
      }),
    })
      .then(async (res) => {
        const data = (await res.json()) as LiveReadingsResponse & { error?: string };
        if (!res.ok || !data?.readings) {
          throw new Error(data?.error || 'No se pudieron sincronizar las lecturas de la fuente.');
        }
        return data;
      })
      .then((data) => {
        if (!active) return;
        setLiveReadings(data.readings);
        setLiveEuchologyPatch(data.euchologyPatch ?? null);
      })
      .catch((err) => {
        if (!active || (err instanceof Error && err.name === 'AbortError')) return;
        setReadingsSyncError(
          err instanceof Error
            ? err.message
            : 'No se pudo consultar la fuente seleccionada; se muestran las lecturas locales del calendario.'
        );
      })
      .finally(() => {
        if (active) setReadingsSyncLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [
    bundle.day.date,
    bundle.day.celebrationTitle,
    bundle.day.season,
    readingsSourceId,
    readingsVariant,
    readingsReloadNonce,
  ]);

  const activeReadings =
    readingsVariant === 'feria' ? (liveReadings ?? bundle.readingsFeria) : bundle.readingsPropio;

  // Synchronize daily Santoral automatically whenever selected date changes
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLiveSaints(null);
    setSaintsLoading(true);
    setSaintsError(null);
    const mm = bundle.day.date.slice(5, 7);
    const dd = bundle.day.date.slice(8, 10);
    setSaintsSourceUrl(`https://www.vaticannews.va/es/santos/${mm}/${dd}.html`);

    fetch('/api/santoral', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ date: bundle.day.date }),
    })
      .then(async (res) => {
        const data = (await res.json()) as Partial<LiveSantoralResponse> & { error?: string };
        if (!res.ok || !Array.isArray(data?.saints) || data.saints.length === 0) {
          throw new Error(data?.error || 'No se pudo sincronizar el santoral en línea.');
        }
        return data as LiveSantoralResponse;
      })
      .then((data) => {
        if (!active) return;
        setLiveSaints(mergeSantoralLists(bundle.saints, data.saints));
        setSaintsSourceUrl(data.sourceUrl);
      })
      .catch((err) => {
        if (!active || (err instanceof Error && err.name === 'AbortError')) return;
        setSaintsError(
          err instanceof Error
            ? err.message
            : 'No se pudo consultar el santoral en línea; se muestra la base local.'
        );
      })
      .finally(() => {
        if (active) setSaintsLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [bundle.day.date, bundle.saints, saintsReloadNonce]);

  const activeSaints = liveSaints ?? bundle.saints;

  const activeJaculatoria =
    bundle.jaculatorias.find((j) => j.id === selectedJacId) ?? bundle.jaculatorias[0];

  const handleSelectJaculatoria = (id: string) => {
    setSelectedJacId(id);
    try {
      localStorage.setItem(STORAGE_KEY_JAC, id);
    } catch {
      // ignore storage quota errors
    }
  };

  const handleCycleJaculatoria = () => {
    const idx = bundle.jaculatorias.findIndex((j) => j.id === activeJaculatoria.id);
    const next = bundle.jaculatorias[(idx + 1) % bundle.jaculatorias.length];
    handleSelectJaculatoria(next.id);
  };

  const copyTextToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback below
    }
    try {
      const el = document.createElement('textarea');
      el.value = text;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      return true;
    } catch {
      return false;
    }
  };

  const handleCopyHeroJaculatoria = async () => {
    await copyTextToClipboard(activeJaculatoria.text);
    setHeroJacCopied(true);
    setTimeout(() => setHeroJacCopied(false), 1800);
  };

  const handleCopyListJaculatoria = async (text: string, id: string) => {
    await copyTextToClipboard(text);
    setListJacCopiedId(id);
    setTimeout(() => setListJacCopiedId(null), 1800);
  };

  const handleConsultLiveLiturgy = async () => {
    setLiveLiturgyLoading(true);
    setLiveLiturgyError(null);
    try {
      const res = await fetch('/api/liturgy/ground', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: bundle.day.date,
          celebrationTitle: bundle.day.celebrationTitle,
          hour: hourPrep.hourLabel,
          season: bundle.day.season,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLiveLiturgyError(data.error || 'No se pudo consultar la liturgia en vivo.');
      } else {
        setLiveLiturgySummary(data.summary || '');
        setLiveLiturgySources(Array.isArray(data.sources) ? data.sources : []);
      }
    } catch {
      setLiveLiturgyError('Error de conexión al consultar las fuentes en vivo.');
    } finally {
      setLiveLiturgyLoading(false);
    }
  };

  const handleGenerateAiReflections = async () => {
    setReflectionsLoading(true);
    setReflectionsError(null);
    try {
      const res = await fetch('/api/reflections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: bundle.day.date,
          celebrationTitle: bundle.day.celebrationTitle,
          season: bundle.day.season,
          readingCitations: `${activeReadings.primeraLectura.citation}, ${activeReadings.evangelio.citation}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReflectionsError(data.error || 'No se pudieron ampliar las reflexiones con IA.');
      } else if (Array.isArray(data.reflections) && data.reflections.length > 0) {
        setReflections(data.reflections);
      }
    } catch {
      setReflectionsError('Error de conexión al solicitar reflexiones patrísticas.');
    } finally {
      setReflectionsLoading(false);
    }
  };

  const handleAdaptMonicionesLocal = () => {
    setMonicionesError(null);
    setMoniciones(
      adaptMonicionesLocally(bundle.day, activeReadings, occasion, customContext)
    );
  };

  const handleAdaptMonicionesAi = async () => {
    setMonicionesLoading(true);
    setMonicionesError(null);
    try {
      const res = await fetch('/api/moniciones/adapt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: bundle.day.date,
          celebrationTitle: bundle.day.celebrationTitle,
          season: bundle.day.season,
          readingCitations: `${activeReadings.primeraLectura.citation}, ${activeReadings.salmoResponsorial.citation}, ${activeReadings.evangelio.citation}`,
          occasion,
          customContext,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMonicionesError(data.error || 'No se pudo redactar con IA.');
      } else {
        setMoniciones(data);
      }
    } catch {
      setMonicionesError('Error de conexión con el servidor al adaptar las moniciones.');
    } finally {
      setMonicionesLoading(false);
    }
  };

  const handleCopyMoniciones = async () => {
    const text = [
      `MONICIONES (${moniciones.occasion})`,
      `Entrada: ${moniciones.entrada}`,
      `Lecturas: ${moniciones.lecturas}`,
      `Evangelio: ${moniciones.evangelio}`,
    ].join('\n\n');
    await copyTextToClipboard(text);
    setMonicionesCopied(true);
    setTimeout(() => setMonicionesCopied(false), 1800);
  };

  const handleRefreshLiveNews = async () => {
    setNewsLoading(true);
    setNewsError(null);
    try {
      const res = await fetch('/api/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: bundle.day.date }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsError(data.error || 'No se pudieron actualizar las noticias en vivo.');
      } else if (Array.isArray(data.items) && data.items.length > 0) {
        setNewsItems(data.items);
      } else {
        setNewsError('No se obtuvieron noticias estructuradas en este intento.');
      }
    } catch {
      setNewsError('Error de conexión al actualizar noticias.');
    } finally {
      setNewsLoading(false);
    }
  };

  const handleRefreshLiveAngelus = async () => {
    setAngelusLoading(true);
    setAngelusError(null);
    try {
      const res = await fetch('/api/angelus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date: bundle.day.date, season: bundle.day.season }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAngelusError(data.error || 'No se pudo consultar el Ángelus en vivo.');
      } else if (Array.isArray(data.entries) && data.entries.length > 0) {
        setAngelusEntries(data.entries);
      } else {
        setAngelusError('No se obtuvieron entradas del Ángelus en este intento.');
      }
    } catch {
      setAngelusError('Error de conexión al consultar el Ángelus.');
    } finally {
      setAngelusLoading(false);
    }
  };

  const buildCurrentPreparationRecord = (): SavedPreparation => ({
    id: `prep-${Date.now()}`,
    savedAt: new Date().toISOString(),
    date: bundle.day.date,
    celebrationTitle: bundle.day.celebrationTitle,
    rank: selectedRank,
    color: bundle.day.color,
    hour: selectedHour,
    readingsVariant,
    occasion: moniciones.occasion,
    selectedJaculatoria: activeJaculatoria.text,
    customNotes,
    euchologyColecta: euchology.colecta,
    precesCustom: customPreces,
    moniciones,
  });

  const persistPreparations = (next: SavedPreparation[]) => {
    setSavedPreparations(next);
    try {
      localStorage.setItem(STORAGE_KEY_PREPS, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleSavePreparation = () => {
    const record = buildCurrentPreparationRecord();
    persistPreparations([record, ...savedPreparations]);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  const handleCopySheet = async () => {
    const text = formatPreparationAsText(buildCurrentPreparationRecord());
    await copyTextToClipboard(text);
    setSheetCopied(true);
    setTimeout(() => setSheetCopied(false), 1800);
  };

  const handleLoadPreparation = (prep: SavedPreparation) => {
    setSelectedDate(prep.date);
    setSelectedRank(prep.rank);
    setSelectedHour(prep.hour);
    setReadingsVariant(prep.readingsVariant);
    setCustomNotes(prep.customNotes);
    setCustomPreces(prep.precesCustom);
    setMoniciones(prep.moniciones);
    setDrawerOpen(false);
    navigateTo('liturgia');
  };

  const handleCopyDrawerPreparation = async (prep: SavedPreparation) => {
    await copyTextToClipboard(formatPreparationAsText(prep));
    setDrawerCopiedId(prep.id);
    setTimeout(() => setDrawerCopiedId(null), 1800);
  };

  const handleDeletePreparation = (id: string) => {
    persistPreparations(savedPreparations.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-stone-900">
      <Header
        currentRoute={currentRoute}
        onNavigate={navigateTo}
        savedCount={savedPreparations.length}
        onOpenSaved={() => setDrawerOpen(true)}
      />

      {/* Mobile/Tablet section navigation bar below sticky header */}
      <nav
        aria-label="Navegación móvil de secciones"
        className="lg:hidden bg-white border-b border-stone-200 px-3.5 py-2 flex items-center gap-3.5 overflow-x-auto text-xs font-medium text-stone-600 no-print"
      >
        {MOBILE_TABS.map((tab) => {
          const isActive = currentRoute === tab.route;
          return (
            <button
              key={tab.route}
              type="button"
              onClick={() => navigateTo(tab.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`py-1.5 whitespace-nowrap shrink-0 cursor-pointer underline-offset-4 ${
                isActive ? 'text-stone-950 font-semibold underline' : 'hover:text-stone-950'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      <main className="flex-1">
        {currentRoute === 'inicio' && (
          <LiturgicalHero
            day={bundle.day}
            artwork={remoteArtwork ?? localArtwork}
            selectedDate={selectedDate}
            selectedRank={selectedRank}
            selectedColor={bundle.day.color}
            activeJaculatoria={activeJaculatoria}
            jaculatoriaCopied={heroJacCopied}
            onDateChange={setSelectedDate}
            onRankChange={setSelectedRank}
            onCycleJaculatoria={handleCycleJaculatoria}
            onCopyJaculatoria={handleCopyHeroJaculatoria}
            onConsultLiveLiturgy={handleConsultLiveLiturgy}
            liveLiturgyLoading={liveLiturgyLoading}
            liveLiturgySummary={liveLiturgySummary}
            liveLiturgySources={liveLiturgySources}
            liveLiturgyError={liveLiturgyError}
            artworkLoading={artworkLoading}
            onNextArtwork={() => setArtworkOffset((prev) => prev + 1)}
          />
        )}

        {currentRoute === 'liturgia' && (
          <LiturgyHoursWorkbench
            day={bundle.day}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            rank={selectedRank}
            onRankChange={setSelectedRank}
            selectedHour={selectedHour}
            onHourChange={setSelectedHour}
            hourPrep={hourPrep}
            euchology={euchology}
            customPreces={customPreces}
            onUpdatePreces={setCustomPreces}
            customNotes={customNotes}
            onUpdateNotes={setCustomNotes}
            onSavePreparation={handleSavePreparation}
            onCopySheet={handleCopySheet}
            justSaved={justSaved}
            sheetCopied={sheetCopied}
            onBackHome={() => navigateTo('inicio')}
          />
        )}

        {currentRoute === 'lecturas' && (
          <ReadingsSection
            day={bundle.day}
            readingsVariant={readingsVariant}
            onVariantChange={setReadingsVariant}
            selectedSourceId={readingsSourceId}
            onSourceChange={setReadingsSourceId}
            readings={activeReadings}
            euchology={euchology}
            syncLoading={readingsSyncLoading}
            syncError={readingsSyncError}
            onRefreshSourceReadings={() => setReadingsReloadNonce((n) => n + 1)}
            onBackHome={() => navigateTo('inicio')}
          />
        )}

        {currentRoute === 'santoral' && (
          <SantoralSection
            day={bundle.day}
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            saints={activeSaints}
            euchology={euchology}
            loading={saintsLoading}
            syncError={saintsError}
            sourceUrl={saintsSourceUrl}
            isLiveSynced={Boolean(liveSaints)}
            onRefreshSantoral={() => setSaintsReloadNonce((n) => n + 1)}
            onBackHome={() => navigateTo('inicio')}
          />
        )}

        {currentRoute === 'angelus' && (
          <AngelusSection
            day={bundle.day}
            entries={angelusEntries}
            onRefreshLiveAngelus={handleRefreshLiveAngelus}
            angelusLoading={angelusLoading}
            angelusError={angelusError}
            onBackHome={() => navigateTo('inicio')}
          />
        )}

        {currentRoute === 'reflexiones' && (
          <ReflectionsAndJaculatorias
            day={bundle.day}
            reflections={reflections}
            traditionFilter={traditionFilter}
            onTraditionChange={setTraditionFilter}
            onGenerateAiReflections={handleGenerateAiReflections}
            reflectionsLoading={reflectionsLoading}
            reflectionsError={reflectionsError}
            jaculatorias={bundle.jaculatorias}
            selectedJaculatoriaId={activeJaculatoria.id}
            onSelectJaculatoria={handleSelectJaculatoria}
            onCopyJaculatoriaText={handleCopyListJaculatoria}
            copiedJacId={listJacCopiedId}
            onBackHome={() => navigateTo('inicio')}
          />
        )}

        {currentRoute === 'moniciones' && (
          <MonicionesSection
            day={bundle.day}
            occasion={occasion}
            customContext={customContext}
            onOccasionChange={setOccasion}
            onCustomContextChange={setCustomContext}
            onAdaptLocal={handleAdaptMonicionesLocal}
            onAdaptWithAi={handleAdaptMonicionesAi}
            moniciones={moniciones}
            aiLoading={monicionesLoading}
            aiError={monicionesError}
            monicionesCopied={monicionesCopied}
            onCopyMoniciones={handleCopyMoniciones}
            onBackHome={() => navigateTo('inicio')}
          />
        )}

        {currentRoute === 'noticias' && (
          <NewsSection
            news={newsItems}
            categoryFilter={newsCategory}
            onCategoryChange={setNewsCategory}
            onRefreshLiveNews={handleRefreshLiveNews}
            newsLoading={newsLoading}
            newsError={newsError}
            onBackHome={() => navigateTo('inicio')}
          />
        )}
      </main>

      <footer className="bg-white border-t border-stone-200 py-10 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            <p className="font-serif text-base font-semibold text-stone-900">
              Semi al Día
            </p>
            <p className="mt-1">
              Subsidio diario para la oración litúrgica, lectura orante, servicio del ambón y formación pastoral.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('inicio');
              }}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Inicio
            </a>
            <a
              href="#/liturgia"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('liturgia');
              }}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Liturgia de las Horas
            </a>
            <a
              href="#/lecturas"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('lecturas');
              }}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Lecturas
            </a>
            <a
              href="#/santoral"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('santoral');
              }}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Santoral
            </a>
            <a
              href="#/angelus"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('angelus');
              }}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Ángelus
            </a>
            <a
              href="#/moniciones"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('moniciones');
              }}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Moniciones
            </a>
            <a
              href="#/noticias"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('noticias');
              }}
              className="hover:text-stone-900 underline underline-offset-4"
            >
              Noticias
            </a>
          </div>
        </div>
      </footer>

      <SavedPreparationsDrawer
        open={drawerOpen}
        preparations={savedPreparations}
        copiedId={drawerCopiedId}
        onClose={() => setDrawerOpen(false)}
        onLoadPreparation={handleLoadPreparation}
        onCopyPreparation={handleCopyDrawerPreparation}
        onDeletePreparation={handleDeletePreparation}
      />
    </div>
  );
}
