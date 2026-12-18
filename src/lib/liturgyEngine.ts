import type {
  AngelusEntry,
  CanonicalHour,
  CelebrationRank,
  DailyLiturgyBundle,
  DailyReadings,
  EuchologySet,
  HourPreparation,
  JaculatoriaOption,
  LiturgicalColor,
  LiturgicalDayInfo,
  MonicionesSet,
  NewsItem,
  PatristicReflection,
  ReadingsSourceOption,
  SacredArtwork,
  SaintEntry,
  SavedPreparation,
} from '../types/liturgy';
import {
  buildCompleteDailyReadings,
  buildCompleteHourPreparation,
} from '../data/liturgyTexts';
import { buildCuratedNews } from '../data/newsSeed';
import { buildAngelusEntriesForDay } from '../data/angelusSeed';
import { selectSacredArtworkForDay } from '../data/sacredArtworks';

export { selectSacredArtworkForDay };

const WEEKDAYS_ES = [
  'Domingo',
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
];

const MONTHS_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

export const OFFICIAL_LITURGY_SOURCES = [
  {
    name: 'Liturgia de las Horas (GitHub)',
    url: 'https://liturgiadelashoras.github.io/',
    scope: 'Oficio Divino completo',
  },
  {
    name: 'Oración de las Horas',
    url: 'https://oraciondelashoras.blogspot.com/',
    scope: 'Laudes, Vísperas y Completas',
  },
  {
    name: 'USCCB — Liturgia de las Horas',
    url: 'https://www.usccb.org/es/prayer-and-worship/liturgy-of-the-hours',
    scope: 'Guía pastoral y rúbricas',
  },
] as const;

export function buildReadingsSourcesForDate(dateStr: string): ReadingsSourceOption[] {
  const parsed = parseLocalDate(dateStr);
  const yyyy = parsed.getFullYear();
  const monthNum = parsed.getMonth() + 1;
  const dayNum = parsed.getDate();
  const mm = String(monthNum).padStart(2, '0');
  const dd = String(dayNum).padStart(2, '0');
  const dow = parsed.getDay();

  return [
    {
      id: 'vatican_news',
      name: 'Vatican News — Evangelio de hoy',
      url: `https://www.vaticannews.va/es/evangelio-de-hoy/${yyyy}/${mm}/${dd}.html`,
      scope: 'Lecturas del día y comentario papal',
      editorialFocus:
        'Presenta la proclamación diaria de la Palabra junto con el comentario catequético y pastoral del Santo Padre publicado por la Santa Sede.',
      euchologyFocus:
        'Acentúa la comunión con la Iglesia universal y la oración por las intenciones del Romano Pontífice.',
    },
    {
      id: 'dominicos',
      name: 'Dominicos — Evangelio del día',
      url:
        dow === 0
          ? `https://www.dominicos.org/predicacion/homilia/${dayNum}-${monthNum}-${yyyy}/lecturas/`
          : `https://www.dominicos.org/predicacion/evangelio-del-dia/${dayNum}-${monthNum}-${yyyy}/`,
      scope: 'Predicación y comentario bíblico',
      editorialFocus:
        'Ofrece las lecturas completas acompañadas de una pauta exegética y teológica de la Orden de Predicadores para preparar la homilía.',
      euchologyFocus:
        'Sugiere unir la oración colecta con la contemplación de la Palabra para anunciar con claridad el misterio del día.',
    },
    {
      id: 'arquidiocesis_gdl',
      name: 'Arquidiócesis de Guadalajara',
      url: `https://arquidiocesisgdl.org/lectura_dia${dayNum}.php`,
      scope: 'Leccionario y calendario mexicano (CEM)',
      editorialFocus:
        'Proporciona las lecturas conforme al Leccionario utilizado en México, integrando las memorias y fiestas propias del calendario de la CEM.',
      euchologyFocus:
        'Mantiene concordancia directa con el Misal Romano edición CEM México (antífonas, colecta, ofrendas y poscomunión).',
    },
  ];
}

export const OFFICIAL_READINGS_SOURCES = [
  {
    name: 'Vatican News — Evangelio de hoy',
    url: 'https://www.vaticannews.va/es/evangelio-de-hoy/2026/12/20.html',
    scope: 'Lecturas y comentario papal',
  },
  {
    name: 'Dominicos — Evangelio del día',
    url: 'https://www.dominicos.org/predicacion/evangelio-del-dia/hoy/',
    scope: 'Predicación y comentario bíblico',
  },
  {
    name: 'Arquidiócesis de Guadalajara',
    url: 'https://arquidiocesisgdl.org/lectura_dia.php',
    scope: 'Leccionario y calendario mexicano',
  },
] as const;

export function parseLocalDate(dateStr: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  return new Date(year, month, day);
}

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function computeEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1;
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month, day);
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
}

export function computeFirstSundayOfAdvent(year: number): Date {
  const christmas = new Date(year, 11, 25);
  const christmasDow = christmas.getDay();
  const daysBackTo4thSunday = christmasDow === 0 ? 7 : christmasDow;
  const fourthSunday = addDays(christmas, -daysBackTo4thSunday);
  return addDays(fourthSunday, -21);
}

function diffDays(a: Date, b: Date): number {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcA - utcB) / 86400000);
}

interface FixedFeast {
  title: string;
  rank: CelebrationRank;
  color: LiturgicalColor;
  cemNote: string;
}

const CEM_FIXED_CALENDAR: Record<string, FixedFeast> = {
  '01-01': {
    title: 'Solemnidad de Santa María, Madre de Dios',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'Precepto en la Iglesia Universal y en el Calendario de la CEM. Octava de Navidad.',
  },
  '01-06': {
    title: 'Epifanía del Señor',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'En México se celebra el 6 de enero o el domingo entre el 2 y el 8 de enero según disposición diocesana.',
  },
  '02-02': {
    title: 'Presentación del Señor',
    rank: 'fiesta',
    color: 'Blanco',
    cemNote: 'Fiesta de la Candelaria. Bendición de las candelas y procesión al inicio de la Eucaristía.',
  },
  '02-05': {
    title: 'San Felipe de Jesús, Presbítero y Mártir',
    rank: 'fiesta',
    color: 'Rojo',
    cemNote: 'Fiesta propia en el Calendario Litúrgico de la CEM. Protomártir de México y patrono de la Arquidiócesis Primada.',
  },
  '03-19': {
    title: 'San José, Esposo de la Bienaventurada Virgen María',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'Solemnidad. Se reza Gloria y Credo; en Cuaresma prevalece el blanco solemne.',
  },
  '03-25': {
    title: 'Anunciación del Señor',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'Solemnidad del Señor. Genuflexión en el Credo al proclamar la Encarnación.',
  },
  '05-21': {
    title: 'San Cristóbal Magallanes, presbítero, y compañeros mártires',
    rank: 'memoria_obligatoria',
    color: 'Rojo',
    cemNote: 'Memoria propia de la CEM: 25 mártires mexicanos de la persecución religiosa.',
  },
  '06-29': {
    title: 'San Pedro y San Pablo, Apóstoles',
    rank: 'solemnidad',
    color: 'Rojo',
    cemNote: 'Solemnidad. Jornada del Óbolo de San Pedro.',
  },
  '08-15': {
    title: 'Asunción de la Bienaventurada Virgen María',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'Solemnidad mariana con Misa de Vigilia y Misa del día.',
  },
  '11-01': {
    title: 'Todos los Santos',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'Solemnidad. Misa y Oficio propio de todos los bienaventurados.',
  },
  '11-02': {
    title: 'Conmemoración de todos los Fieles Difuntos',
    rank: 'solemnidad',
    color: 'Morado',
    cemNote: 'En México se permiten tres Misas por cada sacerdote; se sugiere color morado o negro.',
  },
  '11-23': {
    title: 'Beato Miguel Agustín Pro, Presbítero y Mártir',
    rank: 'memoria_libre',
    color: 'Rojo',
    cemNote: 'Memoria en el Calendario propio de la CEM; gran devoción entre el clero y seminaristas mexicanos.',
  },
  '12-08': {
    title: 'Inmaculada Concepción de la Santísima Virgen María',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'Solemnidad en el tiempo de Adviento. Prefacio propio de la Inmaculada.',
  },
  '12-09': {
    title: 'San Juan Diego Cuauhtlatoatzin',
    rank: 'memoria_obligatoria',
    color: 'Blanco',
    cemNote: 'Memoria obligatoria en el Calendario de la CEM (en México); mensajero de Santa María de Guadalupe.',
  },
  '12-12': {
    title: 'Bienaventurada Virgen María de Guadalupe',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'Solemnidad en México (CEM) y Patrona de América Latina. Eucología y lecturas propias.',
  },
  '12-15': {
    title: 'Feria de la III Semana de Adviento (Mem. libre: Santa María Crucificada de Rosa)',
    rank: 'feria',
    color: 'Morado',
    cemNote: 'Calendario CEM: Feria privilegiada de Adviento; se conserva la eucología de la III semana y pueden hacerse preces por las vocaciones.',
  },
  '12-25': {
    title: 'Natividad del Señor',
    rank: 'solemnidad',
    color: 'Blanco',
    cemNote: 'Solemnidad con cuatro formularios propios (Vigilia, Medianoche, Aurora y Día).',
  },
};

export function computeLiturgicalDay(dateStr: string): LiturgicalDayInfo {
  const date = parseLocalDate(dateStr);
  const year = date.getFullYear();
  const month = date.getMonth();
  const dayOfMonth = date.getDate();
  const dow = date.getDay();
  const mmdd = `${String(month + 1).padStart(2, '0')}-${String(dayOfMonth).padStart(2, '0')}`;

  const adventStart = computeFirstSundayOfAdvent(year);
  const christmas = new Date(year, 11, 25);
  const easter = computeEasterSunday(year);
  const ashWednesday = addDays(easter, -46);
  const palmSunday = addDays(easter, -7);
  const pentecost = addDays(easter, 49);

  const liturgicalYear = date >= adventStart ? year + 1 : year;
  const sundayCycles: Array<'A' | 'B' | 'C'> = ['C', 'A', 'B'];
  const cycleSunday = sundayCycles[liturgicalYear % 3];
  const cycleWeekday: 'Año I' | 'Año II' = liturgicalYear % 2 === 1 ? 'Año I' : 'Año II';

  let season = 'Tiempo Ordinario';
  let weekNumber = 1;
  let weekLabel = 'Semana I del Tiempo Ordinario';
  let color: LiturgicalColor = 'Verde';
  let defaultRank: CelebrationRank = dow === 0 ? 'solemnidad' : 'feria';
  let celebrationTitle = `${WEEKDAYS_ES[dow]} del Tiempo Ordinario`;
  let cemNote = 'Calendario Romano General adaptado por la Conferencia del Episcopado Mexicano (CEM).';

  if (date >= adventStart && date < christmas) {
    season = 'Adviento';
    const d = diffDays(date, adventStart);
    weekNumber = Math.floor(d / 7) + 1;
    const roman = ['I', 'II', 'III', 'IV'][Math.min(weekNumber - 1, 3)];
    weekLabel = `${roman} Semana de Adviento`;
    color = weekNumber === 3 && dow === 0 ? 'Rosa' : 'Morado';
    defaultRank = dow === 0 ? 'solemnidad' : 'feria';

    if (month === 11 && dayOfMonth >= 17 && dayOfMonth <= 23) {
      celebrationTitle = `${dayOfMonth} de diciembre — Feria Mayor de Adviento (Antífona "O")`;
      cemNote = 'Del 17 al 23 de diciembre tienen prioridad las Ferias Mayores de Adviento según la ordenación del Misal y la Liturgia de las Horas (CEM).';
    } else if (dow === 0) {
      celebrationTitle = `${roman} Domingo de Adviento`;
      if (weekNumber === 3) {
        cemNote = 'Domingo "Gaudete" (de la alegría). Se permite el uso de ornamentos color rosa según la tradición romana y CEM.';
      }
    } else {
      celebrationTitle = `${WEEKDAYS_ES[dow]} de la ${roman} Semana de Adviento`;
    }
  } else if (
    (month === 11 && dayOfMonth >= 25) ||
    (month === 0 && dayOfMonth <= 12)
  ) {
    season = 'Navidad';
    weekNumber = 1;
    weekLabel = 'Tiempo de Navidad';
    color = 'Blanco';
    celebrationTitle = dow === 0 ? 'Domingo en la Octava / Tiempo de Navidad' : `${WEEKDAYS_ES[dow]} de Navidad`;
  } else if (date >= ashWednesday && date < palmSunday) {
    season = 'Cuaresma';
    const firstLentSunday = addDays(ashWednesday, 4);
    if (date < firstLentSunday) {
      weekNumber = 1;
      weekLabel = 'Días después de Ceniza';
    } else {
      weekNumber = Math.floor(diffDays(date, firstLentSunday) / 7) + 1;
      const roman = ['I', 'II', 'III', 'IV', 'V'][Math.min(weekNumber - 1, 4)];
      weekLabel = `${roman} Semana de Cuaresma`;
    }
    color = weekNumber === 4 && dow === 0 ? 'Rosa' : 'Morado';
    celebrationTitle =
      diffDays(date, ashWednesday) === 0
        ? 'Miércoles de Ceniza'
        : `${WEEKDAYS_ES[dow]} de la Semana ${weekNumber} de Cuaresma`;
    cemNote = 'Tiempo de conversión y ayuno. Se omite el Aleluya y el Te Deum en las ferias.';
  } else if (date >= palmSunday && date < easter) {
    season = 'Semana Santa';
    weekNumber = 1;
    weekLabel = 'Semana Santa';
    color = dow === 0 || dow === 5 ? 'Rojo' : 'Morado';
    celebrationTitle = dow === 0 ? 'Domingo de Ramos en la Pasión del Señor' : `${WEEKDAYS_ES[dow]} Santo`;
    cemNote = 'Días santos del Triduo y Semana Mayor. Prevalece sobre toda memoria.';
  } else if (date >= easter && date <= pentecost) {
    season = 'Pascua';
    weekNumber = Math.floor(diffDays(date, easter) / 7) + 1;
    weekLabel = `${weekNumber}ª Semana de Pascua`;
    color = date.getTime() === pentecost.getTime() ? 'Rojo' : 'Blanco';
    celebrationTitle =
      diffDays(date, easter) === 0
        ? 'Domingo de Pascua de la Resurrección del Señor'
        : date.getTime() === pentecost.getTime()
          ? 'Solemnidad de Pentecostés'
          : `${WEEKDAYS_ES[dow]} de la ${weekNumber}ª Semana de Pascua`;
  } else {
    season = 'Tiempo Ordinario';
    const jan13 = new Date(year, 0, 13);
    if (date < ashWednesday) {
      weekNumber = Math.max(1, Math.floor(diffDays(date, jan13) / 7) + 1);
    } else {
      const daysUntilAdvent = diffDays(adventStart, date);
      const weeksLeft = Math.ceil(daysUntilAdvent / 7);
      weekNumber = Math.max(6, Math.min(34, 34 - weeksLeft + 1));
    }
    weekLabel = `Semana ${weekNumber} del Tiempo Ordinario`;
    color = 'Verde';
    celebrationTitle = `${WEEKDAYS_ES[dow]} de la Semana ${weekNumber} del Tiempo Ordinario`;
  }

  const fixed = CEM_FIXED_CALENDAR[mmdd];
  if (fixed && season !== 'Semana Santa') {
    if (fixed.rank === 'solemnidad' || fixed.rank === 'fiesta' || dow !== 0) {
      celebrationTitle = fixed.title;
      defaultRank = fixed.rank;
      color = fixed.color;
      cemNote = fixed.cemNote;
    }
  }

  const psalterWeek = (((weekNumber - 1) % 4) + 1) as 1 | 2 | 3 | 4;
  const formattedDate = `${WEEKDAYS_ES[dow]}, ${dayOfMonth} de ${MONTHS_ES[month]} de ${year}`;

  return {
    date: formatIsoDate(date),
    formattedDate,
    weekdayName: WEEKDAYS_ES[dow],
    season,
    weekLabel,
    cycleSunday,
    cycleWeekday,
    psalterWeek,
    defaultRank,
    color,
    celebrationTitle,
    cemNote,
  };
}

export function buildEuchologyForDay(
  day: LiturgicalDayInfo,
  rankOverride?: CelebrationRank
): EuchologySet {
  const effectiveRank = rankOverride ?? day.defaultRank;

  if (day.date.endsWith('-12-12')) {
    return {
      entradaAntiphon:
        'Una gran señal apareció en el cielo: una Mujer vestida del sol, con la luna bajo sus pies y una corona de doce estrellas sobre su cabeza.',
      colecta:
        'Padre de misericordia, que pusiste a este pueblo tuyo bajo la especial protección de la siempre Virgen María de Guadalupe, concédenos, por su intercesión, profundizar en nuestra fe y buscar el progreso de nuestra patria por caminos de justicia y de paz.',
      sobreLasOfrendas:
        'Acepta, Señor, los dones que te presentamos en esta solemnidad de Santa María de Guadalupe, y haz que este sacrificio nos fortalezca en la caridad y en el servicio fiel a tu Iglesia en México.',
      prefacio:
        'Prefacio propio de Santa María de Guadalupe («Porque nos has dado en la Virgen del Tepeyac una madre amorosa que consuela a los pequeños»).',
      comunionAntiphon:
        'No ha hecho cosa igual con ninguna otra nación, ni dio a conocer a otros tan grandes muestras de su amor.',
      despuesDeLaComunion:
        'Que el Cuerpo y la Sangre de tu Hijo, recibidos en este sacramento, nos ayuden, Señor, por intercesión de Santa María de Guadalupe, a reconocernos como hermanos y a construir tu Reino.',
      bendicionSolemne:
        'El Señor los bendiga y los guarde bajo el amparo maternal de Nuestra Señora de Guadalupe.',
      cemReference: 'Misal Romano (Edición CEM México) · Propio de los Santos, 12 de diciembre',
    };
  }

  if (day.season === 'Adviento') {
    const isSolemn = effectiveRank === 'solemnidad' || effectiveRank === 'fiesta';
    return {
      entradaAntiphon:
        'El Señor vendrá y no tardará; iluminará lo que está oculto en las tinieblas y se manifestará a todos los pueblos.',
      colecta: isSolemn
        ? 'Dios todopoderoso y eterno, que llamas a tu Iglesia a velar con lámparas encendidas ante la venida de tu Hijo, concédenos responder con corazón limpio a la gracia de esta celebración y ser testigos fieles de tu Reino.'
        : 'Señor Dios, que ves cómo tu pueblo espera con fe la fiesta del nacimiento de tu Hijo, concédenos llegar a la alegría de tan grande salvación y celebrarla siempre con renovado fervor y espíritu de servicio.',
      sobreLasOfrendas:
        'Te pedimos, Señor, que aceptes con bondad este sacrificio de nuestra pobreza, y que aquello que ofrecemos en tu honor nos alcance el don de una vigilancia santa mientras esperamos la manifestación gloriosa de Cristo.',
      prefacio:
        'Prefacio de Adviento I o II (La doble venida de Cristo / La espera vigilante de los profetas y de la Virgen María).',
      comunionAntiphon:
        'El juez justo dará la corona de justicia a todos los que aguardan con amor su manifestación.',
      despuesDeLaComunion:
        'Imploramos tu misericordia, Señor, para que este alimento divino nos purifique de nuestras fragilidades y nos prepare con alegría al encuentro con Cristo que viene.',
      bendicionSolemne: isSolemn
        ? 'Dios todopoderoso y rico en misericordia los santifique con la luz de Cristo que viene y los llene de sus bendiciones.'
        : undefined,
      cemReference: `Misal Romano (Edición CEM México) · ${day.weekLabel}, ${day.weekdayName}`,
    };
  }

  if (day.season === 'Cuaresma' || day.season === 'Semana Santa') {
    return {
      entradaAntiphon:
        'Cuando me invoques, te escucharé, te libraré y te colmaré de días largos, dice el Señor.',
      colecta:
        'Señor Dios, que por la penitencia y la caridad nos llamas a volver a ti de todo corazón, fortalece la fidelidad de quienes nos preparamos para el ministerio y renueva en tu Iglesia el espíritu de conversión.',
      sobreLasOfrendas:
        'Santifica, Señor, estos dones que presentamos sobre tu altar, para que nos purifiquen en el camino cuaresmal y nos asocien más íntimamente al misterio pascual de tu Hijo.',
      prefacio: 'Prefacio de Cuaresma I (El sentido espiritual del tiempo cuaresmal).',
      comunionAntiphon:
        'No solo de pan vive el hombre, sino de toda palabra que sale de la boca de Dios.',
      despuesDeLaComunion:
        'Alimentados con el Pan de vida, te suplicamos, Señor, que nos hagas crecer en el amor fraterno y en la escucha obediente de tu Palabra.',
      cemReference: `Misal Romano (CEM) · ${day.weekLabel}`,
    };
  }

  if (day.season === 'Pascua' || day.season === 'Navidad') {
    return {
      entradaAntiphon:
        day.season === 'Pascua'
          ? 'Aclamen a Dios con gritos de júbilo, canten himnos a la gloria de su nombre, aleluya.'
          : 'Un niño nos ha nacido, un hijo se nos ha dado; lleva el imperio sobre sus hombros.',
      colecta:
        'Dios nuestro, que iluminas el mundo con la presencia viva de tu Hijo, concede a tu Iglesia perseverar en la alegría de la fe y anunciar sin temor las maravillas de tu salvación.',
      sobreLasOfrendas:
        'Recibe, Señor, las ofrendas de tu familia reunida en acción de gracias y haz que el Espíritu Santo transforme nuestros corazones en ofrenda viva.',
      prefacio:
        day.season === 'Pascua'
          ? 'Prefacio Pascual (Cristo, nuestra Pascua, ha sido inmolado).'
          : 'Prefacio de Navidad (El misterio de la Palabra hecha carne).',
      comunionAntiphon:
        'Cristo ha resucitado y ya no muere más; la muerte ya no tiene dominio sobre él.',
      despuesDeLaComunion:
        'Te damos gracias, Señor, por el don de tu Eucaristía; conserva en nosotros los frutos de este misterio para que demos testimonio de tu amor en medio del mundo.',
      bendicionSolemne:
        effectiveRank === 'solemnidad'
          ? 'El Dios de todo consuelo los colme de su paz y alegría pascual.'
          : undefined,
      cemReference: `Misal Romano (CEM) · ${day.weekLabel}`,
    };
  }

  return {
    entradaAntiphon:
      'Inclina tu oído, Señor, escúchame; salva a tu siervo que en ti confía, Dios mío.',
    colecta:
      effectiveRank === 'solemnidad' || effectiveRank === 'fiesta'
        ? 'Señor Dios, fuerza de los que en ti esperan, concédenos celebrar con fruto este día santo y vivir conforme al Evangelio que anunciamos con nuestra vida.'
        : 'Señor Dios, que ordenas todas las cosas con admirable providencia, escucha las súplicas de tus hijos y concede a tu pueblo caminar siempre en tu presencia con rectitud de corazón.',
    sobreLasOfrendas:
      'Acepta, Señor, el pan y el vino que tu Iglesia te ofrece, y haz que este memorial de la Nueva Alianza sea fuente de unidad y entrega para todos.',
    prefacio: 'Prefacio Común o Dominical del Tiempo Ordinario.',
    comunionAntiphon:
      'El pan que yo les daré es mi carne para la vida del mundo, dice el Señor.',
    despuesDeLaComunion:
      'Renovados por el sacramento de tu amor, te rogamos, Señor, que sepamos servirte en los hermanos y crecer cada día en fidelidad pastoral.',
    cemReference: `Misal Romano (CEM) · ${day.weekLabel}`,
  };
}

export function buildHourPreparation(
  day: LiturgicalDayInfo,
  hour: CanonicalHour,
  rank: CelebrationRank,
  euchology: EuchologySet
): HourPreparation {
  return buildCompleteHourPreparation(day, hour, rank, euchology);
}

export function buildDailyReadings(
  day: LiturgicalDayInfo,
  variant: 'feria' | 'propio_santo'
): DailyReadings {
  return buildCompleteDailyReadings(day, variant);
}

export function extractJaculatoriasFromEuchology(
  day: LiturgicalDayInfo,
  euchology: EuchologySet
): JaculatoriaOption[] {
  return [
    {
      id: 'jac-1',
      text:
        day.season === 'Adviento'
          ? 'Ven, Señor Jesús; renueva en mí un corazón vigilante y humilde.'
          : 'Señor, ordena hoy mis pasos en tu paz y fidelidad.',
      euchologySource: `Inspirada en la Oración Colecta (${euchology.cemReference})`,
      moment: 'Mañana',
    },
    {
      id: 'jac-2',
      text: 'Acepta, Señor, la ofrenda pobre de mi estudio y mi servicio de hoy.',
      euchologySource: 'Inspirada en la Oración sobre las Ofrendas',
      moment: 'Mediodía',
    },
    {
      id: 'jac-3',
      text: 'Purifica, Señor, mis fragilidades y prepárame para servirte con alegría.',
      euchologySource: 'Inspirada en la Oración después de la Comunión',
      moment: 'Tarde',
    },
    {
      id: 'jac-4',
      text: 'En tus manos, Señor, pongo este día; enséñame a responder con obras, no solo de palabra.',
      euchologySource: 'Síntesis de la Antífona del Magníficat y Colecta del día',
      moment: 'Noche',
    },
  ];
}

export function buildDailySantoral(day: LiturgicalDayInfo): SaintEntry[] {
  const mmdd = day.date.slice(5);

  const curatedByMmdd: Record<string, SaintEntry[]> = {
    '02-05': [
      {
        name: 'San Felipe de Jesús',
        title: 'Protomártir de México, religioso franciscano',
        rankLabel: 'Fiesta (CEM) · 5 de febrero',
        century: '1572 – 1597 (Nagasaki)',
        patronage: 'Ciudad de México, jóvenes mexicanos y misioneros',
        biography:
          'Nacido en la Ciudad de México, ingresó entre los franciscanos descalzos. Camino de regreso desde Filipinas naufragó en Japón y sufrió martirio en Nagasaki junto a san Pablo Miki, proclamando el nombre de Jesús hasta expirar.',
        spiritualQuote: '«¡Jesús, Jesús, Jesús!»',
        isMexicanOrCEM: true,
      },
    ],
    '03-19': [
      {
        name: 'San José, Esposo de la Virgen María',
        title: 'Patrono de la Iglesia Universal y de los Seminarios',
        rankLabel: 'Solemnidad · 19 de marzo',
        century: 'Siglo I · Nazaret',
        patronage: 'Iglesia Universal, seminaristas, padres de familia y trabajadores',
        biography:
          'Hombre justo elegido por Dios para custodiar el misterio de la Encarnación y proteger a Jesús y a María. Su obediencia silenciosa y fidelidad cotidiana son escuela permanente de paternidad espiritual para el futuro presbítero.',
        spiritualQuote: '«Hizo lo que el ángel del Señor le había ordenado.» (Mt 1, 24)',
        isMexicanOrCEM: false,
      },
    ],
    '05-21': [
      {
        name: 'San Cristóbal Magallanes y compañeros mártires',
        title: 'Presbíteros y laicos mártires mexicanos',
        rankLabel: 'Memoria Obligatoria (CEM) · 21 de mayo',
        century: '1915 – 1928 (México)',
        patronage: 'Presbiterios, seminarios de México y fidelidad pastoral',
        biography:
          'Veinticinco mártires de la persecución religiosa en México, entre ellos presbíteros diocesanos formados en el seminario y fieles laicos de la Acción Católica, que perdonaron a sus ejecutores confesando el reinado de Cristo.',
        spiritualQuote: '«Muero inocente y perdono de corazón a los que me quitan la vida.»',
        isMexicanOrCEM: true,
      },
    ],
    '06-29': [
      {
        name: 'Santos Pedro y Pablo',
        title: 'Apóstoles, columnas de la Iglesia de Roma',
        rankLabel: 'Solemnidad · 29 de junio',
        century: 'Siglo I · Roma',
        patronage: 'Sucesor de Pedro, misión evangelizadora y comunión eclesial',
        biography:
          'Simón Pedro, pescador de Galilea llamado a confirmar a sus hermanos en la fe, y Pablo de Tarso, apóstol de las gentes, sellaron con su martirio en Roma la predicación del Evangelio a judíos y gentiles.',
        spiritualQuote: '«Tú eres el Mesías, el Hijo de Dios vivo.» (Mt 16, 16)',
        isMexicanOrCEM: false,
      },
    ],
    '08-04': [
      {
        name: 'San Juan María Vianney',
        title: 'Presbítero, Cura de Ars y patrono de los párrocos',
        rankLabel: 'Memoria Obligatoria · 4 de agosto',
        century: '1786 – 1859',
        patronage: 'Párrocos, confesores y seminaristas diocesanos',
        biography:
          'Superó grandes dificultades académicas gracias a su perseverancia y oración. Desde la pequeña parroquia de Ars renovó la vida cristiana de toda Francia mediante la Eucaristía, la catequesis y jornadas enteras en el confesionario.',
        spiritualQuote: '«El sacerdocio es el amor del Corazón de Jesús.»',
        isMexicanOrCEM: false,
      },
    ],
    '08-30': [
      {
        name: 'Santa Rosa de Lima',
        title: 'Virgen, patrona de América Latina y las Filipinas',
        rankLabel: 'Fiesta (América Latina) · 30 de agosto',
        century: '1586 – 1617',
        patronage: 'América Latina, enfermos y vida contemplativa en medio del mundo',
        biography:
          'Isabel Flores de Oliva consagró su vida a Dios como terciaria dominica en Lima, uniendo profunda vida mística con la atención a enfermos y marginados en su propio hogar.',
        spiritualQuote: '«Cuando servimos a los pobres y enfermos, servimos a Jesús.»',
        isMexicanOrCEM: true,
      },
    ],
    '10-04': [
      {
        name: 'San Francisco de Asís',
        title: 'Diácono y fundador de la Orden de Frailes Menores',
        rankLabel: 'Memoria Obligatoria · 4 de octubre',
        century: '1182 – 1226',
        patronage: 'Pobres, ecología cristiana y renovación eclesial',
        biography:
          'Hijo de un mercader de Asís, renunció a toda riqueza para vivir el Evangelio sin glosa junto al Cristo pobre y crucificado. Recibió el encargo de reparar la Iglesia con humildad, fraternidad y alabanza por toda la creación.',
        spiritualQuote: '«Señor, hazme un instrumento de tu paz.»',
        isMexicanOrCEM: false,
      },
    ],
    '11-23': [
      {
        name: 'Beato Miguel Agustín Pro',
        title: 'Presbítero jesuita y mártir mexicano',
        rankLabel: 'Memoria Libre (CEM) · 23 de noviembre',
        century: '1891 – 1927 (Ciudad de México)',
        patronage: 'Jóvenes apostólicos, sacerdotes perseguidos y familias obreras',
        biography:
          'Oriundo de Guadalupe, Zacatecas, ejerció clandestinamente el ministerio sacerdotal durante la persecución religiosa en la capital mexicana, llevando los sacramentos y el auxilio material a cientos de familias hasta su fusilamiento.',
        spiritualQuote: '«¡Viva Cristo Rey!»',
        isMexicanOrCEM: true,
      },
    ],
    '12-08': [
      {
        name: 'Inmaculada Concepción de la Santísima Virgen María',
        title: 'Preservada de todo pecado original desde el primer instante',
        rankLabel: 'Solemnidad · 8 de diciembre',
        century: 'Dogma proclamado en 1854',
        patronage: 'Pureza vocacional, seminarios y vida nueva en Cristo',
        biography:
          'En previsión de los méritos de Cristo Redentor, la Virgen María fue colmada de gracia desde su concepción. La Iglesia contempla en ella la primicia de la humanidad redimida y dócil al Espíritu Santo.',
        spiritualQuote: '«Alégrate, llena de gracia, el Señor está contigo.» (Lc 1, 28)',
        isMexicanOrCEM: false,
      },
    ],
    '12-09': [
      {
        name: 'San Juan Diego Cuauhtlatoatzin',
        title: 'Laico, mensajero de Santa María de Guadalupe',
        rankLabel: 'Memoria Obligatoria (CEM) · 9 de diciembre',
        century: '1474 – 1548',
        patronage: 'Laicos comprometidos, pueblos indígenas y catequistas',
        biography:
          'Indígena chichimeca de Cuautitlán, bautizado con el nombre de Juan Diego. Se distinguió por su piedad eucarística, su humildad y su obediencia confiada al recibir de la Virgen de Guadalupe la misión de llevar las rosas de Castilla ante fray Juan de Zumárraga.',
        spiritualQuote: '«Yo soy un hombrecito, un cordel, una escalerilla de tablas, una hoja.»',
        isMexicanOrCEM: true,
      },
    ],
    '12-12': [
      {
        name: 'Nuestra Señora de Guadalupe',
        title: 'Patrona de México y Emperatriz de América',
        rankLabel: 'Solemnidad (CEM) · 12 de diciembre',
        century: 'Año 1531 · Tepeyac',
        patronage: 'Patrona de México, de América Latina y de las vocaciones en nuestra tierra',
        biography:
          'Entre el 9 y el 12 de diciembre de 1531, la Madre de Dios se manifestó a San Juan Diego en el cerro del Tepeyac pidiendo una casita sagrada para mostrar su amor compasivo a todos los pueblos. Su imagen impresa en la tilma dio origen a una profunda inculturación del Evangelio en México.',
        spiritualQuote:
          '«¿No estoy yo aquí, que soy tu madre? ¿No estás bajo mi sombra y resguardo?»',
        isMexicanOrCEM: true,
      },
    ],
    '12-13': [
      {
        name: 'Santa Lucía de Siracusa',
        title: 'Virgen y mártir',
        rankLabel: 'Memoria Obligatoria · 13 de diciembre',
        century: 'c. 283 – 304',
        patronage: 'Quienes padecen de la vista y fidelidad en la fe',
        biography:
          'Joven cristiana de Siracusa que consagró su virginidad a Cristo y repartió su dote entre los pobres. Sufrió el martirio bajo Diocleciano dando testimonio de la luz de Cristo.',
        spiritualQuote: '«Los que viven castamente son templo del Espíritu Santo.»',
        isMexicanOrCEM: false,
      },
    ],
    '12-14': [
      {
        name: 'San Juan de la Cruz',
        title: 'Presbítero carmelita y Doctor de la Iglesia',
        rankLabel: 'Memoria Obligatoria · 14 de diciembre',
        century: '1542 – 1591',
        patronage: 'Teólogos, poetas y vida contemplativa',
        biography:
          'Junto a santa Teresa de Jesús impulsó la reforma del Carmelo. Sus escritos místicos enseñan que el alma encuentra a Dios en la purificación interior y la caridad silenciosa.',
        spiritualQuote: '«A la tarde te examinarán en el amor; aprende a amar como Dios quiere ser amado.»',
        isMexicanOrCEM: false,
      },
    ],
    '12-15': [
      {
        name: 'Santa María Crucificada de Rosa',
        title: 'Virgen y fundadora de las Siervas de la Caridad',
        rankLabel: 'Conmemoración · 15 de diciembre',
        century: '1813 – 1855 (Brescia)',
        patronage: 'Enfermos, hospitales y obras de misericordia corporal',
        biography:
          'Paola Francesca Maria Di Rosa dedicó su vida desde joven al cuidado de los enfermos durante la epidemia de cólera en Brescia. Fundó la congregación de las Siervas de la Caridad, uniendo la contemplación del Crucificado con el servicio directo a los más vulnerables.',
        spiritualQuote: '«En el rostro del que sufre servimos inmediatamente al Señor crucificado.»',
        isMexicanOrCEM: false,
      },
      {
        name: 'Beato Carlos Steeb',
        title: 'Presbítero y fundador',
        rankLabel: 'Conmemoración · 15 de diciembre',
        century: '1773 – 1856 (Verona)',
        patronage: 'Conversos, sacerdotes confesores y hospitales',
        biography:
          'Nacido en Tubinga en familia luterana, abrazó la fe católica tras estudiar en Verona y fue ordenado sacerdote. Sirvió heroicamente a los enfermos militares y fundó el Instituto de las Hermanas de la Misericordia.',
        spiritualQuote: '«La caridad pastoral no conoce fronteras cuando nace del sagrario.»',
        isMexicanOrCEM: false,
      },
    ],
    '12-16': [
      {
        name: 'Santa Adelaida',
        title: 'Emperatriz y monja benedictina',
        rankLabel: 'Martirologio Romano · 16 de diciembre',
        century: '931 – 999',
        patronage: 'Gobernantes cristianos, viudas y constructores de paz',
        biography:
          'Hija de Rodolfo, rey de Borgoña, contrajo matrimonio con Otón el Grande, emperador del Sacro Romano Imperio. Gobernó con prudencia durante la minoría de edad de Otón III, sirvió atentamente a los más pobres, promovió iglesias y monasterios, y pasó sus últimos días retirada en oración en Seltz.',
        spiritualQuote: '',
        isMexicanOrCEM: false,
      },
      {
        name: 'San David',
        title: 'Rey de Israel y profeta',
        rankLabel: 'Martirologio Romano · 16 de diciembre',
        century: 'Siglo X a. C.',
        patronage: 'Salmistas, cantores litúrgicos y pastores del pueblo de Dios',
        biography:
          'Elegido por Dios cuando aún pastoreaba las ovejas de su padre Jesé, gobernó Israel y recibió la promesa de un reino eterno cumplido en Jesucristo. Su corazón orante y penitente inspiró el libro de los Salmos que reza diariamente la Iglesia.',
        spiritualQuote: '',
        isMexicanOrCEM: false,
      },
    ],
    '12-17': [
      {
        name: 'San Juan de Matha',
        title: 'Presbítero y fundador de la Orden de la Santísima Trinidad',
        rankLabel: 'Martirologio Romano · 17 de diciembre',
        century: '1154 – 1213',
        patronage: 'Obras de redención, privados de libertad y caridad fraterna',
        biography:
          'Nacido en Provenza y profesor de teología en París, fue ordenado sacerdote a los cuarenta años y fundó con cuatro ermitaños la Orden de la Santísima Trinidad para rescatar cautivos cristianos en el norte de África mediante la entrega pacífica y la hospitalidad.',
        spiritualQuote: '',
        isMexicanOrCEM: false,
      },
      {
        name: 'Santos Ananías, Azarías y Misael',
        title: 'Jóvenes fieles de Babilonia',
        rankLabel: 'Martirologio Romano · 17 de diciembre',
        century: 'Siglo VI a. C.',
        patronage: 'Jóvenes fieles ante la prueba y oración de alabanza (Dn 3)',
        biography:
          'Deportados a Babilonia junto con el profeta Daniel, rehusaron adorar la estatua de oro del rey Nabucodonosor. Arrojados al horno ardiente, caminaron ilesos entre las llamas entonando el cántico de alabanza de toda la creación al Señor.',
        spiritualQuote: '«Bendito seas, Señor, Dios de nuestros padres.» (Dn 3, 52)',
        isMexicanOrCEM: false,
      },
    ],
  };

  if (curatedByMmdd[mmdd]) {
    return curatedByMmdd[mmdd];
  }

  return [
    {
      name: `Santos y beatos del ${day.formattedDate}`,
      title: 'Martirologio Romano',
      rankLabel: `Santoral del día · ${day.formattedDate}`,
      century: 'Tradición de la Iglesia',
      patronage: 'Vida espiritual y testimonio del Evangelio',
      biography:
        `Memoria diaria de los santos y beatos conmemorados por la Iglesia el ${day.formattedDate}. Puedes pulsar «Actualizar» o revisar la conexión para consultar la reseña completa del Martirologio Romano en Vatican News.`,
      spiritualQuote: '',
      isMexicanOrCEM: false,
    },
  ];
}

export function buildDailyReflections(day: LiturgicalDayInfo): PatristicReflection[] {
  return [
    {
      id: 'ref-apostolico',
      tradition: 'Padres Apostólicos',
      author: 'San Ignacio de Antioquía',
      eraOrRole: 'Padre Apostólico · Obispo y Mártir (c. 107)',
      title: 'Obras visibles, coherencia interior y fidelidad hasta el fin',
      sourceWork: 'Carta a los Efesios, 14-15',
      quote:
        '«Es mejor callar y ser, que hablar y no ser. Bueno es enseñar, si el que habla practica lo que dice.»',
      reflection:
        `A la luz del camino litúrgico de ${day.weekLabel}, San Ignacio advierte contra la fractura entre la palabra pronunciada y la obediencia concreta del corazón. Para el seminarista, estudiar teología y proclamar la Palabra exige permitir que el Evangelio transforme primero las decisiones cotidianas.`,
      pastoralApplication:
        'Revisar hoy en el examen particular si nuestra respuesta a Dios ha sido un "sí" de labios o un servicio humilde en la comunidad.',
    },
    {
      id: 'ref-doctor',
      tradition: 'Doctores de la Iglesia',
      author: 'San Agustín de Hipona',
      eraOrRole: 'Doctor de la Iglesia · Obispo (354–430)',
      title: 'La humildad como cimiento de la espera y del ministerio',
      sourceWork: 'Sermón 185 y Comentario al Salmo 33',
      quote:
        '«Si quieres alcanzar la altura de Dios, construye primero el cimiento profundo de la humildad.»',
      reflection:
        'Comenta San Agustín que los soberbios rechazan la sencillez del camino de Cristo porque confían en su propia justicia, mientras los humildes acogen con alegría la corrección y el llamado de la gracia.',
      pastoralApplication:
        'Cultivar la docilidad en la dirección espiritual y la cercanía hacia los más sencillos de la parroquia o apostolado.',
    },
    {
      id: 'ref-magisterio',
      tradition: 'Magisterio',
      author: 'Concilio Vaticano II y Pastores Dabo Vobis',
      eraOrRole: 'Magisterio de la Iglesia · Formación Sacerdotal',
      title: 'La Liturgia de las Horas como escuela del corazón sacerdotal',
      sourceWork: 'Sacrosanctum Concilium 84-90 · Pastores Dabo Vobis 48',
      quote:
        '«La oración litúrgica de las Horas es verdamente la voz de la misma Esposa que habla al Esposo, y la oración de Cristo con su Cuerpo al Padre.»',
      reflection:
        'El Magisterio recuerda que quien se prepara al presbiterado no reza el Oficio Divino como un mero requisito privado, sino en nombre de toda la Iglesia y en comunión con los que no pueden o no saben orar.',
      pastoralApplication:
        'Preparar con antelación las antífonas y salmos de Laudes y Vísperas para orar sin prisa y con sentido eclesial.',
    },
  ];
}

export function adaptMonicionesLocally(
  day: LiturgicalDayInfo,
  readings: DailyReadings,
  occasion: string,
  customContext = ''
): MonicionesSet {
  const cleanOccasion = occasion.trim() || 'Celebración ferial ordinaria';
  const extraDetail = customContext.trim();
  const contextClause = extraDetail ? ` (${extraDetail})` : '';

  if (cleanOccasion.toLowerCase().includes('aniversario sacerdotal')) {
    return {
      occasion: `${cleanOccasion}${contextClause}`,
      entrada: `Hermanos, con corazón agradecido nos reunimos hoy en torno al altar en esta ${day.celebrationTitle} para dar gracias a Dios por el don del sacerdocio ministerial y el aniversario sacerdotal que hoy celebramos${contextClause}. Unamos nuestra oración pidiendo que el Buen Pastor siga sosteniendo a sus ministros en fidelidad y alegría. Nos ponemos de pie.`,
      lecturas: `La Palabra de Dios (${readings.primeraLectura.citation}) nos recuerda que todo ministerio nace de la misericordia de Dios y se sostiene en la humildad de un pueblo que confía en el Señor. Escuchemos con gratitud.`,
      evangelio: `En el Evangelio (${readings.evangelio.citation}), Cristo nos muestra que la verdadera fecundidad sacerdotal y cristiana está en responder con obras concretas al amor del Padre. Aclamemos el Evangelio.`,
      rubricTip:
        'Sugerencia pastoral: Si es Misa de acción de gracias por aniversario sacerdotal, cuidar que la oración universal incluya una intención explícita por la perseverancia del presbítero y por nuevas vocaciones.',
    };
  }

  if (cleanOccasion.toLowerCase().includes('solemnidad')) {
    return {
      occasion: `${cleanOccasion}${contextClause}`,
      entrada: `Queridos hermanos, la Iglesia nos convoca con gozo a celebrar esta Solemnidad${contextClause} dentro del marco de ${day.season}. Dispuestos a participar plenamente del misterio pascual que hoy se actualiza en la Eucaristía, iniciemos nuestra celebración cantando juntos.`,
      lecturas: `Las lecturas de esta solemnidad (${readings.primeraLectura.citation} y ${readings.salmoResponsorial.citation}) despliegan el designio salvífico de Dios que ilumina nuestra historia. Abramos el entendimiento y el corazón.`,
      evangelio: `El Evangelio según ${readings.evangelio.citation} es el culmen de esta proclamación festiva: Cristo mismo nos habla hoy para confirmar nuestra fe. De pie, entonemos el Aleluya.`,
      rubricTip:
        'Rúbrica: En Solemnidades se canta o recita el Gloria (salvo en las excepciones propias del Misal) y el Credo.',
    };
  }

  if (cleanOccasion.toLowerCase().includes('fiesta')) {
    return {
      occasion: `${cleanOccasion}${contextClause}`,
      entrada: `Con alegría cristiana nos congregamos en la casa del Señor para celebrar esta Fiesta importante${contextClause}. Que el testimonio luminoso de quienes nos precedieron en la fe avive nuestro compromiso diario. Comencemos cantando.`,
      lecturas: `A través de la primera lectura (${readings.primeraLectura.citation}) y el salmo responsorial, el Señor nos muestra cómo su gracia transforma a los humildes en testigos de su Reino. Escuchemos con atención.`,
      evangelio: `Dispongámonos a escuchar el santo Evangelio (${readings.evangelio.citation}), fuente de toda santidad y alegría apostólica. Nos ponemos de pie.`,
      rubricTip:
        'Rúbrica: En las Fiestas se recita el Gloria, pero no se dice el Credo (a excepción de las Fiestas del Señor que caen en domingo).',
    };
  }

  if (cleanOccasion.toLowerCase().includes('vocaciones')) {
    return {
      occasion: `${cleanOccasion}${contextClause}`,
      entrada: `Hermanos, en esta celebración${contextClause} elevamos una súplica especial al Dueño de la mies por las vocaciones sacerdotales, religiosas y misioneras en nuestra diócesis y en todo México. Pidamos corazones generosos y valientes. Iniciemos nuestra Eucaristía.`,
      lecturas: `La Palabra que vamos a escuchar (${readings.primeraLectura.citation}) nos habla del llamado de Dios a formar un pueblo dócil y atento a su voz. Escuchemos en silencio interior.`,
      evangelio: `En el Evangelio (${readings.evangelio.citation}), Jesús nos invita a pasar de las palabras a la entrega concreta en la viña del Padre. Aclamemos la Buena Nueva.`,
      rubricTip:
        'Sugerencia: En seminarios y parroquias se recomienda incluir en la monición el nombre de la diócesis o comunidad seminarística por la que se ora.',
    };
  }

  if (cleanOccasion.toLowerCase().includes('difuntos') || cleanOccasion.toLowerCase().includes('luctuoso')) {
    return {
      occasion: `${cleanOccasion}${contextClause}`,
      entrada: `Hermanos, iluminados por la esperanza de la Resurrección de Cristo, nos reunimos en este altar para encomendar a la misericordia del Padre a nuestros hermanos difuntos${contextClause}. Que este sacrificio eucarístico sea consuelo y fortaleza para todos. Comencemos.`,
      lecturas: `Las lecturas (${readings.primeraLectura.citation}) nos recuerdan que la fidelidad del Señor alcanza más allá de la muerte y que el humilde encuentra refugio en Él. Escuchemos con fe.`,
      evangelio: `La Palabra de Cristo en el Evangelio (${readings.evangelio.citation}) ilumina nuestro duelo y nos llama a caminar en la verdad que conduce a la vida eterna. Nos ponemos de pie.`,
      rubricTip:
        'Rúbrica: Mantener un tono sobrio, sereno y pascual en las moniciones fúnebres; evitar elogios biográficos extensos antes de las lecturas.',
    };
  }

  return {
    occasion: `${cleanOccasion}${contextClause}`,
    entrada: `Hermanos, reunidos como comunidad creyente en este ${day.celebrationTitle}${contextClause}, dispongamos el corazón para acoger la Palabra de Dios y celebrar el memorial de Cristo. Iniciemos nuestra celebración poniéndonos de pie.`,
    lecturas: `La primera lectura (${readings.primeraLectura.citation}) y el salmo nos invitan a escuchar con humildad la voz del Señor que guía a su pueblo en ${day.season}. Escuchemos atentamente.`,
    evangelio: `El Evangelio (${readings.evangelio.citation}) nos confronta con la coherencia entre lo que profesamos y lo que vivimos cada día. Aclamemos de pie al Señor que nos habla.`,
    rubricTip:
      'Indicaciones prácticas (OGMR): Las moniciones deben ser breves, sobrias y preparadas por escrito para no competir con la proclamación de la Palabra.',
  };
}

export function buildDefaultNews(day: LiturgicalDayInfo): NewsItem[] {
  return buildCuratedNews(day);
}

export function buildAngelusForDay(day: LiturgicalDayInfo): AngelusEntry[] {
  return buildAngelusEntriesForDay(day);
}

export function buildDailyLiturgyBundle(dateStr: string): DailyLiturgyBundle {
  const day = computeLiturgicalDay(dateStr);
  const euchology = buildEuchologyForDay(day);
  const artwork = selectSacredArtworkForDay(day, day.defaultRank);
  const readingsFeria = buildDailyReadings(day, 'feria');
  const readingsPropio = buildDailyReadings(day, 'propio_santo');
  const jaculatorias = extractJaculatoriasFromEuchology(day, euchology);
  const saints = buildDailySantoral(day);
  const reflections = buildDailyReflections(day);
  const defaultMoniciones = adaptMonicionesLocally(day, readingsFeria, 'Celebración ferial ordinaria');
  const news = buildDefaultNews(day);
  const angelusEntries = buildAngelusForDay(day);

  return {
    day,
    euchology,
    artwork,
    readingsFeria,
    readingsPropio,
    jaculatorias,
    saints,
    reflections,
    defaultMoniciones,
    news,
    angelusEntries,
  };
}

export function formatPreparationAsText(prep: SavedPreparation): string {
  const lines = [
    `SEMI AL DÍA — HOJA LITÚRGICA PREPARADA`,
    `Fecha: ${prep.date}`,
    `Celebración: ${prep.celebrationTitle}`,
    `Grado: ${prep.rank.toUpperCase()} | Color litúrgico: ${prep.color}`,
    `Hora Canónica: ${prep.hour.toUpperCase()}`,
    `Ocasión de moniciones: ${prep.occasion}`,
    '',
    '--- EUCOLOGÍA DEL DÍA (CEM) ---',
    prep.euchologyColecta,
    '',
    '--- JACULATORIA DEL DÍA ---',
    `"${prep.selectedJaculatoria}"`,
    '',
    '--- MONICIONES ---',
    `Entrada: ${prep.moniciones.entrada}`,
    `Lecturas: ${prep.moniciones.lecturas}`,
    `Evangelio: ${prep.moniciones.evangelio}`,
  ];

  if (prep.precesCustom.length > 0) {
    lines.push('', '--- PRECES PREPARADAS ---', ...prep.precesCustom.map((p, i) => `${i + 1}. ${p}`));
  }

  if (prep.customNotes.trim()) {
    lines.push('', '--- NOTAS DEL SEMINARISTA ---', prep.customNotes.trim());
  }

  return lines.join('\n');
}
