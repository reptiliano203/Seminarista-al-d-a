import type { RitualDetail, RitualSummary } from '../types/liturgy.ts';

export const LITURGIA_PAPAL_RITUALS_SEED: RitualSummary[] = [
  // Libros y Rituales
  {
    id: 'lp-seed-1',
    title: 'Ritual del Bautismo de niños',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/613-ritual-del-bautismo-de-ni%C3%B1os.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Edición típica española del Ritual Romano para el Bautismo de niños, orientaciones doctrinales, celebración y textos rituales.',
  },
  {
    id: 'lp-seed-2',
    title: 'Ritual del Matrimonio',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1032-ritual-del-matrimonio.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Celebración del matrimonio dentro y fuera de la Misa, consentimiento, entrega de anillos y arras y bendición nupcial.',
  },
  {
    id: 'lp-seed-3',
    title: 'Ritual de Órdenes (Diaconado, Presbiterado y Episcopado)',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/946-ritual-de-%C3%B3rdenes.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Ritos de ordenación episcopal, presbiteral y diaconal conforme al Pontifical Romano.',
  },
  {
    id: 'lp-seed-4',
    title: 'Bendicional (De benedictionibus)',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/736-bendicional.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Bendiciones de personas, familias, edificios, objetos sagrados y devocionales del Ritual Romano.',
  },
  {
    id: 'lp-seed-5',
    title: 'Ritual de dedicación de iglesias y altares',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1046-ritual-de-dedicaci%C3%B3n-de-iglesias-y-altares.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Ordo Dedicationis Ecclesiae et Altaris: aspersión, unción con el Santo Crisma, incensación e iluminación.',
  },
  {
    id: 'lp-seed-6',
    title: 'Ritual de exequias',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/756-ritual-de-exequias.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Estaciones exequiales en casa del difunto, templo y cementerio según el Ordo Exsequiarum.',
  },
  {
    id: 'lp-seed-7',
    title: 'Ceremonial de los Obispos',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/502-ceremonial-de-los-obispos.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Normas litúrgicas para la Misa estacional, visita pastoral y celebraciones presididas por el Obispo.',
  },
  {
    id: 'lp-seed-8',
    title: 'Oraciones para revestirse (Ad induendas vestes sacerdotales)',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/566-oraciones-para-revestirse.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Oraciones tradicionales de sacristía para amito, alba, cíngulo, estola y casulla.',
  },
  {
    id: 'lp-seed-9',
    title: 'Rito para instituir Catequistas',
    category: 'Libros y Rituales',
    url: 'https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1149-rito-para-instituir-catequistas.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Ministerio laical de catequista instituido según el Motu Proprio Antiquum Ministerium.',
  },
  // Sacramentos
  {
    id: 'lp-seed-10',
    title: 'El Bautismo de niños (Rúbricas y desarrollo)',
    category: 'Sacramentos',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/771-el-bautismo-de-ni%C3%B1os.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Rito de acogida, Liturgia de la Palabra, ablución bautismal, crismación, vestido blanco y cirio encendido.',
  },
  {
    id: 'lp-seed-11',
    title: 'La Confirmación',
    category: 'Sacramentos',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/876-la-confirmaci%C3%B3n.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Renovación de las promesas bautismales, imposición de manos y crismación en la frente.',
  },
  {
    id: 'lp-seed-12',
    title: 'El sacramento de la Penitencia',
    category: 'Sacramentos',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1013-el-sacramento-de-la-penitencia.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Rito para reconciliar a un solo penitente y fórmula sacramental de absolución.',
  },
  {
    id: 'lp-seed-13',
    title: 'Celebraciones penitenciales',
    category: 'Sacramentos',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/843-celebraciones-penitenciales.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Estructura comunitaria de escucha de la Palabra, examen de conciencia y confesión individual.',
  },
  {
    id: 'lp-seed-14',
    title: 'La comunión a los enfermos',
    category: 'Sacramentos',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1008-la-comuni%C3%B3n-a-los-enfermos.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Rito ordinario y breve para llevar la Sagrada Comunión a los enfermos fuera de la Iglesia.',
  },
  {
    id: 'lp-seed-15',
    title: 'El Viático',
    category: 'Sacramentos',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/764-el-vi%C3%A1tico.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Celebración del Viático dentro y fuera de la Misa con renovación de la profesión bautismal.',
  },
  {
    id: 'lp-seed-16',
    title: 'Unción de los Enfermos',
    category: 'Sacramentos',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1065-unci%C3%B3n-de-los-enfermos.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Rito litúrgico de la unción en la frente y las manos con el óleo de los enfermos.',
  },
  // Sacramentales
  {
    id: 'lp-seed-17',
    title: 'Exposición y bendición con el Santísimo Sacramento',
    category: 'Sacramentales',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/685-exposici%C3%B3n-y-bendici%C3%B3n-con-el-sant%C3%ADsimo-sacramento.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Rúbricas para la exposición prolongada y breve, incensación, Tantum Ergo, oración y bendición eucarística.',
  },
  {
    id: 'lp-seed-18',
    title: 'La institución de acólitos',
    category: 'Sacramentales',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/510-la-instituci%C3%B3n-de-ac%C3%B3litos.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Llamada de los candidatos, homilía, oración de bendición y entrega de la patena con el pan o el cáliz.',
  },
  {
    id: 'lp-seed-19',
    title: 'La bendición de la Corona de Adviento',
    category: 'Sacramentales',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/1037-la-bendici%C3%B3n-de-la-corona-de-adviento.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Oración de bendición litúrgica de la Corona de Adviento al inicio del año litúrgico.',
  },
  {
    id: 'lp-seed-20',
    title: 'La bendición del «belén» o «nacimiento»',
    category: 'Sacramentales',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/1042-la-bendici%C3%B3n-del-%C2%ABbel%C3%A9n%C2%BB-o-%C2%ABnacimiento%C2%BB.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Celebración sacramental del Bendicional para bendecir el pesebre en la iglesia o en la familia.',
  },
  // Liturgia Episcopal
  {
    id: 'lp-seed-21',
    title: 'La introducción de un nuevo párroco',
    category: 'Liturgia Episcopal',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/liturgia-episcopal/1028-la-introducci%C3%B3n-de-un-nuevo-p%C3%A1rroco.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Toma de posesión de parroquia: lectura del nombramiento, entrega de llaves, bautisterio, sede y confesionario.',
  },
  {
    id: 'lp-seed-22',
    title: 'La Bendición Apostólica',
    category: 'Liturgia Episcopal',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/liturgia-episcopal/233-la-bendici%C3%B3n-apost%C3%B3lica.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Fórmula y normas litúrgicas para la bendición papal y episcopal con indulgencia plenaria.',
  },
  // Ritos del Año
  {
    id: 'lp-seed-23',
    title: 'Guía de las celebraciones de Semana Santa',
    category: 'Ritos del Año',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/ritos-durante-el-a%C3%B1o/238-las-celebraciones-de-semana-santa.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Domingo de Ramos, Misa Crismal, Triduo Pascual, Adoración de la Cruz y Vigilia Pascual.',
  },
  {
    id: 'lp-seed-24',
    title: 'Corpus Christi (Procesión y estación eucarística)',
    category: 'Ritos del Año',
    url: 'https://liturgiapapal.org/index.php/manual-de-liturgia/ritos-durante-el-a%C3%B1o/275-corpus-christi.html',
    sourceName: 'Liturgia Papal (liturgiapapal.org)',
    summary: 'Normativa ceremonial para la procesión eucarística con el Santísimo Sacramento y las estaciones.',
  },
];

export const LITURGIA_PAPAL_RITUAL_DETAILS_BY_URL: Record<string, RitualDetail> = {
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/613-ritual-del-bautismo-de-ni%C3%B1os.html": {
    "id": "lp-seed-1-detail",
    "title": "Ritual del Bautismo de niños",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/613-ritual-del-bautismo-de-ni%C3%B1os.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/BauNin.png",
    "sections": [
      {
        "paragraphs": [
          "Orientaciones doctrinales y pastorales",
          "Capítulo I. Bautismo de varios niños",
          "Capítulo II. Bautismo de un solo niño",
          "Capítulo III. Bautismo de un niño en peligro de muerte",
          "Capítulo IV. Para recibir en la iglesia a un niño ya bautizado"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Orientaciones doctrinales y pastorales",
        "url": "https://liturgiapapal.org/attachments/article/612/1%20Parte.pdf"
      },
      {
        "title": "Capítulo I. Bautismo de varios niños",
        "url": "https://liturgiapapal.org/attachments/article/612/2%20Parte.pdf"
      },
      {
        "title": "Capítulo II. Bautismo de un solo niño",
        "url": "https://liturgiapapal.org/attachments/article/612/3%20Parte.pdf"
      },
      {
        "title": "Capítulo III. Bautismo de un niño en peligro de muerte",
        "url": "https://liturgiapapal.org/attachments/article/612/4%20Parte.pdf"
      },
      {
        "title": "Capítulo IV. Para recibir en la iglesia a un niño ya bautizado",
        "url": "https://liturgiapapal.org/attachments/article/612/5%20Parte.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1032-ritual-del-matrimonio.html": {
    "id": "lp-seed-2-detail",
    "title": "Ritual del Matrimonio",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1032-ritual-del-matrimonio.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/Matrimonio.png",
    "sections": [
      {
        "paragraphs": [
          "VERSIÓN DE MÉXICO",
          "Introducción general",
          "Capítulo I. Celebración del Matrimonio dentro de la Misa",
          "Capíutulo II. Celebración del Matrimonio fuera de la Misa",
          "Capítulo III. Celebración del Matrimonio ante un asistente laico",
          "VERSIÓN DE ESPAÑA",
          "Introducción general",
          "Capítulo I. Celebración del Matrimonio dentro de la Misa"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Introducción general",
        "url": "https://liturgiapapal.org/attachments/article/1031/Praenotanda.pdf"
      },
      {
        "title": "Capítulo I. Celebración del Matrimonio dentro de la Misa",
        "url": "https://liturgiapapal.org/attachments/article/1031/En%20Misa.pdf"
      },
      {
        "title": "Capíutulo II. Celebración del Matrimonio fuera de la Misa",
        "url": "https://liturgiapapal.org/attachments/article/1031/Fuera%20de%20Misa.pdf"
      },
      {
        "title": "Capítulo III. Celebración del Matrimonio ante un asistente laico",
        "url": "https://liturgiapapal.org/attachments/article/1031/Asistente%20laico.pdf"
      },
      {
        "title": "Introducción general",
        "url": "https://liturgiapapal.org/attachments/article/1031/Introduccio%CC%81n%20general.pdf"
      },
      {
        "title": "Capítulo I. Celebración del Matrimonio dentro de la Misa",
        "url": "https://liturgiapapal.org/attachments/article/1031/Capi%CC%81tulo%20I.pdf"
      },
      {
        "title": "Capíutulo II. Celebración del Matrimonio fuera de la Misa",
        "url": "https://liturgiapapal.org/attachments/article/1031/Capi%CC%81tulo%20II.pdf"
      },
      {
        "title": "Capítulo III. Celebración del Matrimonio entre parte católica y parte catecúmena o no cristiana",
        "url": "https://liturgiapapal.org/attachments/article/1031/Capitulo%20III.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/946-ritual-de-%C3%B3rdenes.html": {
    "id": "lp-seed-3-detail",
    "title": "Ritual de Órdenes (Diaconado, Presbiterado y Episcopado)",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/946-ritual-de-%C3%B3rdenes.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/ORDENES.png",
    "sections": [
      {
        "paragraphs": [
          "Introducción general",
          "I. Ordenación del obispo",
          "II. Ordenación de presbíteros",
          "III. Ordenación de diáconos"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Introducción general",
        "url": "https://liturgiapapal.org/attachments/article/945/Introduccio%CC%81n.pdf"
      },
      {
        "title": "Ordenación del obispo",
        "url": "https://liturgiapapal.org/attachments/article/945/Episcopal.pdf"
      },
      {
        "title": "Ordenación de presbíteros",
        "url": "https://liturgiapapal.org/attachments/article/945/Presbitaral.pdf"
      },
      {
        "title": "Ordenación de diáconos",
        "url": "https://liturgiapapal.org/attachments/article/945/Diaconal.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/736-bendicional.html": {
    "id": "lp-seed-4-detail",
    "title": "Bendicional (De benedictionibus)",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/736-bendicional.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/bendicional.png",
    "sections": [
      {
        "paragraphs": [
          "ORIENTACIONES GENERALES",
          "PRIMERA PARTE: BENDICIONES QUE SE REFIEREN DIRECTAMENTE A LAS PERSONAS",
          "Bendición de las familias y de sus miembros",
          "Bendición de las familias",
          "Bendición anual de las familias en sus propias casas",
          "Bendiciones de los esposos",
          "Bendiciones de los niños",
          "Bendición de los hijos"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "ORIENTACIONES GENERALES",
        "url": "https://liturgiapapal.org/attachments/article/966/ORIENTACIONES%20GENERALES.pdf"
      },
      {
        "title": "PRIMERA PARTE: BENDICIONES QUE SE REFIEREN DIRECTAMENTE A LAS PERSONAS",
        "url": "https://liturgiapapal.org/attachments/article/966/I%20Parte.pdf"
      },
      {
        "title": "Bendición de las familias y de sus miembros",
        "url": "https://liturgiapapal.org/attachments/article/966/Familias%20Completo.pdf"
      },
      {
        "title": "Bendición de las familias",
        "url": "https://liturgiapapal.org/attachments/article/966/Familias.pdf"
      },
      {
        "title": "Bendición anual de las familias en sus propias casas",
        "url": "https://liturgiapapal.org/attachments/article/966/Anual%20familias.pdf"
      },
      {
        "title": "Bendiciones de los esposos",
        "url": "https://liturgiapapal.org/attachments/article/966/Esposos.pdf"
      },
      {
        "title": "Bendiciones de los niños",
        "url": "https://liturgiapapal.org/attachments/article/966/Nin%CC%83os.pdf"
      },
      {
        "title": "Bendición de los hijos",
        "url": "https://liturgiapapal.org/attachments/article/966/Hijos.pdf"
      },
      {
        "title": "Bendición de los prometidos",
        "url": "https://liturgiapapal.org/attachments/article/966/Prometidos.pdf"
      },
      {
        "title": "Bendición de la mujer antes o despúes del parto",
        "url": "https://liturgiapapal.org/attachments/article/966/Parto.pdf"
      },
      {
        "title": "Bendición de los ancianos que ya no salen de casa",
        "url": "https://liturgiapapal.org/attachments/article/966/Ancianos.pdf"
      },
      {
        "title": "Bendición de los enfermos",
        "url": "https://liturgiapapal.org/attachments/article/966/Enfermos.pdf"
      },
      {
        "title": "Bendición de los que son enviados a anunciar el evangelio",
        "url": "https://liturgiapapal.org/attachments/article/966/Anunciar.pdf"
      },
      {
        "title": "Bendiciones relativas a la catequesis y a la oración en común",
        "url": "https://liturgiapapal.org/attachments/article/966/Catequesis.pdf"
      },
      {
        "title": "Bendición para diversos ministerios eclesiásticos",
        "url": "https://liturgiapapal.org/attachments/article/966/Ministerios1.pdf"
      },
      {
        "title": "Bendición de acólitos",
        "url": "https://liturgiapapal.org/attachments/article/966/Acolitos.pdf"
      },
      {
        "title": "Bendición de ministros de la caridad",
        "url": "https://liturgiapapal.org/attachments/article/966/Caridad.pdf"
      },
      {
        "title": "Bendición de las asociaciones de ayuda en las necesidades públicas",
        "url": "https://liturgiapapal.org/attachments/article/966/Asociac.pdf"
      },
      {
        "title": "Bendición de los peregrinos",
        "url": "https://liturgiapapal.org/attachments/article/966/Peregrinos.pdf"
      },
      {
        "title": "Bendición de los que van a emprender un viaje",
        "url": "https://liturgiapapal.org/attachments/article/966/Viaje.pdf"
      },
      {
        "title": "SEGUNDA PARTE: BENDICIONES QUE ATAñEN A LAS CONSTRUCCIONES Y A LAS DIVERSAS ACTIVIDADES DE LOS CRISTIANOS",
        "url": "https://liturgiapapal.org/attachments/article/967/II%20Parte.pdf"
      },
      {
        "title": "Bendición de los trabajos que preparan la estructura de un nuevo edificio",
        "url": "https://liturgiapapal.org/attachments/article/967/Primera%20piedra.pdf"
      },
      {
        "title": "Bendición de una nueva casa",
        "url": "https://liturgiapapal.org/attachments/article/967/Casa2.pdf"
      },
      {
        "title": "Bendición de un nuevo seminario",
        "url": "https://liturgiapapal.org/attachments/article/967/Seminario.pdf"
      },
      {
        "title": "Bendición de una nueva casa religiosa",
        "url": "https://liturgiapapal.org/attachments/article/967/Casareligiosa.pdf"
      },
      {
        "title": "Bendición de una nueva escuela o universidad",
        "url": "https://liturgiapapal.org/attachments/article/967/Escuela.pdf"
      },
      {
        "title": "Bendición de una nueva biblioteca",
        "url": "https://liturgiapapal.org/attachments/article/967/Biblioteca.pdf"
      },
      {
        "title": "Bendición de un nuevo hospital o de cualquier centro destinado al cuidado de los enfermos",
        "url": "https://liturgiapapal.org/attachments/article/967/Hospital.pdf"
      },
      {
        "title": "Bendición de un laboratorio, un taller o una tienda de comercio",
        "url": "https://liturgiapapal.org/attachments/article/967/Taller.pdf"
      },
      {
        "title": "Bendición de locales destinados a los medios de comunicación social",
        "url": "https://liturgiapapal.org/attachments/article/967/COmunicacion.pdf"
      },
      {
        "title": "Bendición de gimnasios y otras instalaciones deportivas",
        "url": "https://liturgiapapal.org/attachments/article/967/Depote.pdf"
      },
      {
        "title": "Bendición de todo lo relacionado con los desplazamientos humanos",
        "url": "https://liturgiapapal.org/attachments/article/967/Desplazamiento.pdf"
      },
      {
        "title": "Bendición de algunos instrumentos técnicos",
        "url": "https://liturgiapapal.org/attachments/article/967/Te%CC%81cnicos.pdf"
      },
      {
        "title": "Bendición de los instrumentos de trabajo",
        "url": "https://liturgiapapal.org/attachments/article/967/Instumentos%20trabajo.pdf"
      },
      {
        "title": "Bendición de una bandera",
        "url": "https://liturgiapapal.org/attachments/article/967/Bandera.pdf"
      },
      {
        "title": "Bendición de los animales",
        "url": "https://liturgiapapal.org/attachments/article/967/Animales.pdf"
      },
      {
        "title": "Bendición de los campos, las tierras de cultivo y los terrenos de pasto",
        "url": "https://liturgiapapal.org/attachments/article/967/Campo.pdf"
      },
      {
        "title": "Bendición de los términos de una población",
        "url": "https://liturgiapapal.org/attachments/article/967/Poblacio%CC%81n.pdf"
      },
      {
        "title": "Bendición en la presentación de los nuevos frutos",
        "url": "https://liturgiapapal.org/attachments/article/967/Frutos.pdf"
      },
      {
        "title": "Bendición de la mesa",
        "url": "https://liturgiapapal.org/attachments/article/967/Mesa.pdf"
      },
      {
        "title": "TERCERA PARTE: BENDICIóN DE LAS COSAS QUE EN LAS IGLESIAS SE DESTINAN AL USO LITúRGICO O A LAS PRáCTICAS DE DEVOCIóN",
        "url": "https://liturgiapapal.org/attachments/article/968/III%20Parte.pdf"
      },
      {
        "title": "Bendición del baptisterio o de la nueva pila bautismal",
        "url": "https://liturgiapapal.org/attachments/article/968/Bautismal.pdf"
      },
      {
        "title": "Bendiciones con ocasión de la inauguración de una cátedra o una sede presidencial, de un ambón, de un sagrario o de una sede para la celebración del sacramento de la penitencia",
        "url": "https://liturgiapapal.org/attachments/article/968/PartesIglesia.pdf"
      },
      {
        "title": "Cátedra o una sede presidencial",
        "url": "https://liturgiapapal.org/attachments/article/968/Sede.pdf"
      },
      {
        "title": "Ambón",
        "url": "https://liturgiapapal.org/attachments/article/968/Ambo%CC%81n.pdf"
      },
      {
        "title": "Sagrario",
        "url": "https://liturgiapapal.org/attachments/article/968/Sagrario.pdf"
      },
      {
        "title": "Sede para la celebración del sacramento de la penitencia",
        "url": "https://liturgiapapal.org/attachments/article/968/Confesionario.pdf"
      },
      {
        "title": "Bendición de una nueva puerta de la Iglesia",
        "url": "https://liturgiapapal.org/attachments/article/968/Puerta.pdf"
      },
      {
        "title": "Bendición de una nueva cruz que se ha de exponer a la pública veneración",
        "url": "https://liturgiapapal.org/attachments/article/968/Cruz.pdf"
      },
      {
        "title": "Bendición de las imágenes que se exponen a la pública veneración de los fieles",
        "url": "https://liturgiapapal.org/attachments/article/968/Ima%CC%81genes.pdf"
      },
      {
        "title": "Bendición de una campana",
        "url": "https://liturgiapapal.org/attachments/article/968/Campana.pdf"
      },
      {
        "title": "Bendición de un órgano",
        "url": "https://liturgiapapal.org/attachments/article/968/Organo.pdf"
      },
      {
        "title": "Bendición de objetos que se usan en las celebraciones litúrgicas",
        "url": "https://liturgiapapal.org/attachments/article/968/Celebrac.pdf"
      },
      {
        "title": "Bendición del agua fuera de la celebración de la misa",
        "url": "https://liturgiapapal.org/attachments/article/968/Agua.pdf"
      },
      {
        "title": "Bendición de la corona de Adviento",
        "url": "https://liturgiapapal.org/attachments/article/968/Adviento.pdf"
      },
      {
        "title": "Bendición del Belén navideño",
        "url": "https://liturgiapapal.org/attachments/article/968/Belen.pdf"
      },
      {
        "title": "Bendición del árbol de Navidad",
        "url": "https://liturgiapapal.org/attachments/article/968/Arbol1.pdf"
      },
      {
        "title": "Bendición de las estaciones del vía crucis",
        "url": "https://liturgiapapal.org/attachments/article/968/Via%20Crucis.pdf"
      },
      {
        "title": "Bendición de un cementerio",
        "url": "https://liturgiapapal.org/attachments/article/968/Cementerio.pdf"
      },
      {
        "title": "CUARTA PARTE: BENDICIóN DE CIERTOS OBJETOS DE DEVOCIóN DEL PUEBLO CRISTIANO",
        "url": "https://liturgiapapal.org/attachments/article/968/IV%20Parte.pdf"
      },
      {
        "title": "Bendición de bebidas, comestibles u otras cosas por motivos de devoción",
        "url": "https://liturgiapapal.org/attachments/article/968/Comestibles.pdf"
      },
      {
        "title": "Bendición de los objetos destinados a ejercitar la piedad y la devoción",
        "url": "https://liturgiapapal.org/attachments/article/968/Devocion.pdf"
      },
      {
        "title": "Bendición de los rosarios",
        "url": "https://liturgiapapal.org/attachments/article/968/Rosario.pdf"
      },
      {
        "title": "Bendición e imposición del escapulario",
        "url": "https://liturgiapapal.org/attachments/article/968/Escapulario.pdf"
      },
      {
        "title": "Bendición de un hábito",
        "url": "https://liturgiapapal.org/attachments/article/968/Habito.pdf"
      },
      {
        "title": "QUINTA PARTE: BENDICIONES PARA DIVERSAS CIRCUNSTANCIAS",
        "url": "https://liturgiapapal.org/attachments/article/968/V%20Parte.pdf"
      },
      {
        "title": "Bendición en la acción de gracias por los beneficios recibidos",
        "url": "https://liturgiapapal.org/attachments/article/968/Gracias.pdf"
      },
      {
        "title": "Bendición para diversas ocasiones",
        "url": "https://liturgiapapal.org/attachments/article/968/Diversas.pdf"
      },
      {
        "title": "Parte 3",
        "url": "https://liturgiapapal.org/attachments/article/737/Parte%203.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1046-ritual-de-dedicaci%C3%B3n-de-iglesias-y-altares.html": {
    "id": "lp-seed-5-detail",
    "title": "Ritual de dedicación de iglesias y altares",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1046-ritual-de-dedicaci%C3%B3n-de-iglesias-y-altares.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/DedicacionIglesias.png",
    "sections": [
      {
        "paragraphs": [
          "I. Colocación de la primera piedra o comienzo de la construcción de una iglesia",
          "II. Dedicación de una iglesia",
          "III. Dedicación de una iglesia en la cual ya se celebran habitualmente los Sagrados Misterios",
          "IV. Dedicación de un altar",
          "V. Bendición de un altar móvil"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "I. Colocación de la primera piedra o comienzo de la construcción de una iglesia",
        "url": "https://liturgiapapal.org/attachments/article/1045/COLOCACIO%CC%81N%20DE%20LA%20PRIMERA%20PIEDRA%20O%20COMIENZO%20DE%20LA%20CONSTRUCCIO%CC%81N%20DE%20UNA%20IGLESIA.pdf"
      },
      {
        "title": "II. Dedicación de una iglesia",
        "url": "https://liturgiapapal.org/attachments/article/1045/DEDICACIO%CC%81N%20DE%20UNA%20IGLESIA.pdf"
      },
      {
        "title": "III. Dedicación de una iglesia en la cual ya se celebran habitualmente los Sagrados Misterios",
        "url": "https://liturgiapapal.org/attachments/article/1045/Donde%20ya%20se%20celebra.pdf"
      },
      {
        "title": "IV. Dedicación de un altar",
        "url": "https://liturgiapapal.org/attachments/article/1045/Dedicacion%20de%20un%20altar.pdf"
      },
      {
        "title": "V. Bendición de un altar móvil",
        "url": "https://liturgiapapal.org/attachments/article/1045/BENDICIO%CC%81N%20DE%20UN%20ALTAR.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/756-ritual-de-exequias.html": {
    "id": "lp-seed-6-detail",
    "title": "Ritual de exequias",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/756-ritual-de-exequias.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/Exequias.png",
    "sections": [
      {
        "paragraphs": [
          "I. Praenotanda",
          "II. Preces para antes de las exequias",
          "III. Forma típica de las exequias con tres estaciones",
          "IV. Rito simplificado de las exequias con una sola estación en la iglesia",
          "V. Celebración de las exequias ante la urna de las cenizas"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Praenotanda",
        "url": "https://liturgiapapal.org/attachments/article/755/Praenotanda.pdf"
      },
      {
        "title": "Preces para antes de las exequias",
        "url": "https://liturgiapapal.org/attachments/article/755/Preces%20para%20antes%20de%20las%20exequias.pdf"
      },
      {
        "title": "Forma típica de las exequias con tres estaciones",
        "url": "https://liturgiapapal.org/attachments/article/755/Forma%20ti%CC%81pica%20de%20las%20exequias.pdf"
      },
      {
        "title": "Rito simplificado de las exequias con una sola estación en la iglesia",
        "url": "https://liturgiapapal.org/attachments/article/755/Rito%20simplificado%20de%20exequias.pdf"
      },
      {
        "title": "Celebración de las exequias ante la urna de las cenizas",
        "url": "https://liturgiapapal.org/attachments/article/755/Exequias%20ante%20cenizas.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/502-ceremonial-de-los-obispos.html": {
    "id": "lp-seed-7-detail",
    "title": "Ceremonial de los Obispos",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/502-ceremonial-de-los-obispos.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/Episcop.png",
    "sections": [
      {
        "paragraphs": [
          "Proemio",
          "Parte I: La liturgia episcopal en general",
          "I. Índole e importancia de la liturgia episcopal",
          "II. Oficios y ministerios en la liturgia episcopal",
          "III. La iglesia catedral",
          "IV. Algunas normas más generales",
          "Parte II: La Misa",
          "I. La Misa estacional del obispo diocesano"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Proemio",
        "url": "https://liturgiapapal.org/attachments/article/1015/PROEMIO.pdf"
      },
      {
        "title": "Parte I: La liturgia episcopal en general",
        "url": "https://liturgiapapal.org/attachments/article/1015/1%20Parte.pdf"
      },
      {
        "title": "I. Índole e importancia de la liturgia episcopal",
        "url": "https://liturgiapapal.org/attachments/article/1015/1.1.pdf"
      },
      {
        "title": "II. Oficios y ministerios en la liturgia episcopal",
        "url": "https://liturgiapapal.org/attachments/article/1015/1.2.pdf"
      },
      {
        "title": "III. La iglesia catedral",
        "url": "https://liturgiapapal.org/attachments/article/1015/1.3.pdf"
      },
      {
        "title": "IV. Algunas normas más generales",
        "url": "https://liturgiapapal.org/attachments/article/1015/1.4.pdf"
      },
      {
        "title": "Parte II: La Misa",
        "url": "https://liturgiapapal.org/attachments/article/1015/2%20Parte.pdf"
      },
      {
        "title": "I. La Misa estacional del obispo diocesano",
        "url": "https://liturgiapapal.org/attachments/article/1015/2.1.pdf"
      },
      {
        "title": "II. Otras Misas celebradas por el obispo",
        "url": "https://liturgiapapal.org/attachments/article/1015/2.2.pdf"
      },
      {
        "title": "III. Misa presidida por el obispo sin que celebre la eucaristía",
        "url": "https://liturgiapapal.org/attachments/article/1015/2.3.pdf"
      },
      {
        "title": "Parte III: Liturgia de las Horas y celebraciones de la Palabra de Dios",
        "url": "https://liturgiapapal.org/attachments/article/1015/3%20Parte.pdf"
      },
      {
        "title": "I. Celebración de vísperas en las principales solemnidades",
        "url": "https://liturgiapapal.org/attachments/article/1015/3.1.pdf"
      },
      {
        "title": "II. Vísperas celebradas en forma más simple",
        "url": "https://liturgiapapal.org/attachments/article/1015/3.2.pdf"
      },
      {
        "title": "III. Laudes matutinas",
        "url": "https://liturgiapapal.org/attachments/article/1015/3.3.pdf"
      },
      {
        "title": "IV. Oficio de lectura",
        "url": "https://liturgiapapal.org/attachments/article/1015/3.4.pdf"
      },
      {
        "title": "V. Tercia, sexta, nona",
        "url": "https://liturgiapapal.org/attachments/article/1015/3.5.pdf"
      },
      {
        "title": "VI. Completas.",
        "url": "https://liturgiapapal.org/attachments/article/1015/3.6.pdf"
      },
      {
        "title": "VII. Celebraciones de la Palabra de Dios.VII. Celebraciones de la Palabra de Dios",
        "url": "https://liturgiapapal.org/attachments/article/1015/3.7.pdf"
      },
      {
        "title": "Parte IV. Celebración de los Misterios del Señor durante el año litúrgico",
        "url": "https://liturgiapapal.org/attachments/article/1015/4%20parte.pdf"
      },
      {
        "title": "I. Tiempo de Adviento y de Navidad",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.1.pdf"
      },
      {
        "title": "II. Fiesta de la Presentación del Señor",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.2.pdf"
      },
      {
        "title": "III. Tiempo de Cuaresma",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.3.pdf"
      },
      {
        "title": "IV. Miércoles de Ceniza",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.4.pdf"
      },
      {
        "title": "V. Asambleas cuaresmales",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.5.pdf"
      },
      {
        "title": "VI. Domingo de Ramos en la Pasión del Señor",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.6.pdf"
      },
      {
        "title": "VII. Misa Crismal",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.7.pdf"
      },
      {
        "title": "VIII. Sagrado Triduo Pascual",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.8.pdf"
      },
      {
        "title": "IX. Misa en la Cena del Señor",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.9.pdf"
      },
      {
        "title": "X. Celebración de la Pasión del Señor",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.10.pdf"
      },
      {
        "title": "XI. Vigilia Pascual",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.11.pdf"
      },
      {
        "title": "XII. Tiempo Pascual",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.12.pdf"
      },
      {
        "title": "XIII. Tiempo durante el año",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.13.pdf"
      },
      {
        "title": "XIV. Rogativas y cuatro témporas del año",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.14.pdf"
      },
      {
        "title": "XV. Solemnidad del Santísimo Cuerpo y Sangre de Cristo",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.15.pdf"
      },
      {
        "title": "XVI. Conmemoración de todos los fieles difuntos",
        "url": "https://liturgiapapal.org/attachments/article/1015/4.16.pdf"
      },
      {
        "title": "Parte V. Los Sacramentos",
        "url": "https://liturgiapapal.org/attachments/article/1015/5%20Parte.pdf"
      },
      {
        "title": "I. Iniciación cristiana",
        "url": "https://liturgiapapal.org/attachments/article/1015/5.1.pdf"
      },
      {
        "title": "II. Sacramento del orden",
        "url": "https://liturgiapapal.org/attachments/article/1015/5.2.pdf"
      },
      {
        "title": "III. Sacramento del matrimonio",
        "url": "https://liturgiapapal.org/attachments/article/1015/5.3.pdf"
      },
      {
        "title": "IV. Sacramento de la penitencia",
        "url": "https://liturgiapapal.org/attachments/article/1015/5.4.pdf"
      },
      {
        "title": "V. El sacramento de la unción de los enfermos",
        "url": "https://liturgiapapal.org/attachments/article/1015/5.5.pdf"
      },
      {
        "title": "Parte VI. Sacramentales",
        "url": "https://liturgiapapal.org/attachments/article/1015/6%20Parte.pdf"
      },
      {
        "title": "I. Bendición de un abad",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.1.pdf"
      },
      {
        "title": "II. Bendición de una abadesa",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.2.pdf"
      },
      {
        "title": "III. Consagración de vírgenes",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.3.pdf"
      },
      {
        "title": "IV. Profesión perpetua de los religiosos",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.4.pdf"
      },
      {
        "title": "V. Profesión perpetua de religiosas",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.5.pdf"
      },
      {
        "title": "VI. Institución de lectores y de acólitos",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.6.pdf"
      },
      {
        "title": "VII. Exequias presididas por el obispo",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.7.pdf"
      },
      {
        "title": "VIII. Colocación de la primera piedra o comienzo de la construcción de una iglesia",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.8.pdf"
      },
      {
        "title": "IX. Dedicación de una iglesia",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.9.pdf"
      },
      {
        "title": "X. Dedicación de una iglesia en la cual ya se celebran habitualmente los sagrados misterios",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.10.pdf"
      },
      {
        "title": "XI. Dedicación de un altar",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.11.pdf"
      },
      {
        "title": "XII. Bendición de una iglesia",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.12.pdf"
      },
      {
        "title": "XIII. Bendición de un altar",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.13.pdf"
      },
      {
        "title": "XIV. Bendición del cáliz y de la patena",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.14.pdf"
      },
      {
        "title": "XV. Bendición de una nueva fuente bautismal",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.15.pdf"
      },
      {
        "title": "XVI. Bendición de una cruz nueva para exponerla a la veneración publica",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.16.pdf"
      },
      {
        "title": "XVII. Bendición de la campana",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.17.pdf"
      },
      {
        "title": "XVIII. Ritual de la coronación de una imagen de la Santísima Virgen María",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.18.pdf"
      },
      {
        "title": "XIX. Bendición de un cementerio",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.19.pdf"
      },
      {
        "title": "XX. Rogativa pública que debe hacerse cuando se ha inferido una grave injuria a una iglesia",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.20.pdf"
      },
      {
        "title": "XXI. Procesiones",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.21.pdf"
      },
      {
        "title": "XXII. Exposición y bendición Eucarística",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.22.pdf"
      },
      {
        "title": "XXIII. Bendiciones que da el obispo",
        "url": "https://liturgiapapal.org/attachments/article/1015/6.23.pdf"
      },
      {
        "title": "Parte VII. Días notables de la vida del obispo",
        "url": "https://liturgiapapal.org/attachments/article/1015/7%20Parte.pdf"
      },
      {
        "title": "I. Elección del obispo",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.1.pdf"
      },
      {
        "title": "II. Ordenación del obispo",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.2.pdf"
      },
      {
        "title": "III. Toma de posesión de la diócesis",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.3.pdf"
      },
      {
        "title": "IV. Recepción del obispo en su iglesia catedral",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.4.pdf"
      },
      {
        "title": "V. Imposición del palio",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.5.pdf"
      },
      {
        "title": "VI. Traslado de un obispo a otra sede o renuncia de un obispo",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.6.pdf"
      },
      {
        "title": "VII. Muerte y exequias del obispo",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.7.pdf"
      },
      {
        "title": "VIII. Sede episcopal vacante",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.8.pdf"
      },
      {
        "title": "IX. Celebración de algunos aniversarios",
        "url": "https://liturgiapapal.org/attachments/article/1015/7.9.pdf"
      },
      {
        "title": "Parte VIII. Celebraciones litúrgicas unidas con actos solemnes de gobierno episcopal",
        "url": "https://liturgiapapal.org/attachments/article/1015/8%20Parte.pdf"
      },
      {
        "title": "I. Concilios plenarios o concilios provinciales y sínodos diocesanos",
        "url": "https://liturgiapapal.org/attachments/article/1015/8.1.pdf"
      },
      {
        "title": "II. Visita pastoral",
        "url": "https://liturgiapapal.org/attachments/article/1015/8.2.pdf"
      },
      {
        "title": "III. Introducción del nuevo párroco",
        "url": "https://liturgiapapal.org/attachments/article/1015/8.3.pdf"
      },
      {
        "title": "Apéndices",
        "url": "https://liturgiapapal.org/attachments/article/1015/Apendices.pdf"
      },
      {
        "title": "I. Vestiduras de los prelados",
        "url": "https://liturgiapapal.org/attachments/article/1015/A1.pdf"
      },
      {
        "title": "II. Tabla de los días litúrgicos",
        "url": "https://liturgiapapal.org/attachments/article/1015/A2.pdf"
      },
      {
        "title": "III. Tabla de las Misas rituales, para diversas circunstancias, votivas y de las Misas por los difuntos",
        "url": "https://liturgiapapal.org/attachments/article/1015/A3.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/566-oraciones-para-revestirse.html": {
    "id": "lp-seed-8-detail",
    "title": "Oraciones para revestirse (Ad induendas vestes sacerdotales)",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/566-oraciones-para-revestirse.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/Revestirse.jpg",
    "sections": [
      {
        "paragraphs": [
          "Oraciones que puede rezar el diácono",
          "Oraciones que puede rezar el presbítero",
          "Oraciones que puede rezar el obispo"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Oraciones Misa",
        "url": "https://liturgiapapal.org/attachments/article/518/Oraciones%20Misa.pdf"
      },
      {
        "title": "Oraciones que puede rezar el diácono",
        "url": "https://liturgiapapal.org/attachments/article/518/Oraciones%20diacono.pdf"
      },
      {
        "title": "Oraciones que puede rezar el presbítero",
        "url": "https://liturgiapapal.org/attachments/article/518/Oraciones%20presbitero.pdf"
      },
      {
        "title": "Oraciones que puede rezar el obispo",
        "url": "https://liturgiapapal.org/attachments/article/518/Oraciones%20obispo.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1149-rito-para-instituir-catequistas.html": {
    "id": "lp-seed-9-detail",
    "title": "Rito para instituir Catequistas",
    "category": "Libros y Rituales",
    "url": "https://liturgiapapal.org/index.php/recursos-lit%C3%BArgicos/libros-lit%C3%BArgicos/1149-rito-para-instituir-catequistas.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Libros/Nuevas/Catequistas.png",
    "sections": [
      {
        "paragraphs": [
          "Versión típica latina",
          "Traducción al español"
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Versión típica latina",
        "url": "https://liturgiapapal.org/attachments/article/1148/CATECHISTARUM.pdf"
      },
      {
        "title": "Traducción al español",
        "url": "https://liturgiapapal.org/attachments/article/1148/Catequistas.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/771-el-bautismo-de-ni%C3%B1os.html": {
    "id": "lp-seed-10-detail",
    "title": "El Bautismo de niños (Rúbricas y desarrollo)",
    "category": "Sacramentos",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/771-el-bautismo-de-ni%C3%B1os.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/bautizoNinos.jpg",
    "sections": [
      {
        "paragraphs": [
          "Existen dos rituales para el Bautismo. El primero es el Ritual para el Bautismo de los Niños (en adelante RBN) y el Ritual para la Iniciación Cristiana de Adultos (RICA). Adulto es todo aquel que ha pasado de la infancia y tiene uso de razón (CIC 852); por tanto, se usará el RICA con ellos, y con los que no tienen uso de razón el RBN.",
          "El ministro ordinario del Bautismo es el obispo, el presbítero y el diácono. Pero, ante su ausencia, puede administrar el sacramento cualquier persona con tal de que tenga la debida intención (CIC 861). Es decir, hasta un no bautizado puede administrar el Bautismo si tiene la intención. Pero ha de preferirse como ministro del sacramento a una persona que sepa bautizar debidamente (Ídem).",
          "Quien va a recibir el Bautismo debe tener, en la medida de lo posible, un padrino (CIC 872). Tiene la función de ayudar a que el niño llegue a profesar la fe y a expresarla en su vida (RBN 8). Puede ser un solo padrino o una sola madrina, o uno y una (CIC 873). El padrino debe ser elegido por quien va a bautizarse o pos sus padres o tutores, y debe haber cumplido los 16 años de edad, ser católico, estar confirmado, haber hecho la primera comunión, llevar una vida congruente con la fe, no estar afectado por pena canónica, y no ser el papá o la mamá de quien se ha de bautizar (CIC 874).",
          "Para administrar el Bautismo, el diácono, el presbítero se revisten con sobrepelliz sobre la sotana o con alba, y estola. Pueden, asimismo, usar la capa pluvial (RBN 35). El obispo se reviste con alba, cruz pectoral, estola y capa pluvial y mitra (CE 449). Pero si se administra el sacramento dentro de la Misa, el presbítero o el obispo se revisten como es habitual para la Misa.",
          "El Bautismo puede celebrarse cualquier día, aunque es aconsejable que se administre en domingo o en la Vigilia Pascual (CIC 856).",
          "Si se celebra el Bautismo en la Misa, se emplea el formulario ritual correspondiente y ornamentos blancos, salvo que sea un domingo de Adviento, Cuaresma o Pascua; las ferias de Semana Santa o de la Octava de Pascua; el Miércoles de Ceniza, las solemnidades y la conmemoración de los fieles difuntos. En estos casos, se emplea el propio del día, y los ornamentos del color que corresponda.",
          "El lugar propio para celebrar el Bautismo es una iglesia u oratorio; aunque en casos de necesidad, puede hacerse en una casa particular o en hospitales (CIC 857, 859 y 860). La regla general es que sea la en la iglesia parroquial de los padres (CIC 857), aunque puede ser en cualquier otra iglesia u oratorio y, en caso de necesidad, en cualquier lugar decente (CIC 859)"
        ]
      },
      {
        "rubricHeading": "Rito de acogida",
        "paragraphs": [
          "El Bautismo de los niños comienza en la puerta de la iglesia. Ahí se dirige el celebrante, conde encuentra al bautizando con sus papás y padrinos. Procede a interrogar a los papás y padrinos sobre el nombre del niño y sobre lo que piden a la Iglesia. Luego, signa al niño en la frente, tras lo cual los papás y padrinos lo signan. Luego, entran todos a la iglesia (RBN 32 a 43).",
          "Si celebra obispo, el obispo no se dirige a la puerta, sino que entra como de costumbre y se dirige a la cátedra. En caso de que celebre el Bautismo en Misa, venera el altar y lo inciensa. Luego va a la cátedra. Cuando el obispo está en la cátedra, el párroco u otro presbítero, se dirige a la puerta y preside el rito de acogida (CE 435 y 436).",
          "Si se celebra el Bautismo en la Misa, cuando han entrado el bautizando, se omite el saludo y el rito penitencial y se inicia la Misa con el Gloria (salvo en Adviento y Cuaresma) y la oración colecta (RBN 29).",
          "Si se va a bautizar a un niño en la Vigilia Pascual, el rito de acogida debe celebrarse antes de que inicie la Vigilia (RBN 28)."
        ]
      },
      {
        "rubricHeading": "Liturgia de la Palabra",
        "paragraphs": [
          "Después de la colecta, o de que hayan ingresado, se celebra la Liturgia de la Palabra, con la lectura de las perícopas propuestas en el Ritual. Si se celebra en la Misa dominical, o en Semana Santa, en la Octava de Pascua, en las solemnidades, el Miércoles de Ceniza o la conmemoración de los fieles difuntos, se proclaman las lecturas que corresponden a ese día; de lo contrario, se utilizan las lecturas propias del Bautismo.",
          "Tras las lecturas tiene lugar la homilía. Al terminar, se hace la oración de los fieles. Aún cuando se administre el sacramento dentro de una Misa celebrada en una solemnidad o en un domingo, la profesión de fe no se lleva a cabo en este momento, pues tendrá lugar en posteriormente (RBN 29). Si celebra un obispo, deja la mitra para la oración de los fieles.",
          "La oración de los fieles no concluye con una plegaria, sino que inmediatamente se inicia el canto de las letanías de los santos (RBN 85). Los fieles tributan a los santos el culto de dulía desde los orígenes mismos del cristianismo. Veneramos la memoria de aquellos que, habiéndose identificado plenamente con Cristo durante la vida terrena, han llegado a la gloria del cielo y han recibido la corona de la inmortalidad. Desde la antigüedad se pide su intercesión por el Pueblo de Dios. Estas letanías se solían cantar en las procesiones. Siguiendo esa tradición se pide la ayuda de los santos en el tránsito de la muerte a la Vida, y en el caminar por la vida.",
          "Terminadas las letanías, el celebrante reza la oración de exorcismo (RBN 86). No se realiza porque se considere que el demonio tenga poseída la inteligencia o voluntad de los niños, sino para declarar la victoria de Cristo sobre el poder de las tinieblas. No es una declaración puramente nominal o de deseo, pues forma un todo con el sacramento, por medio del cual los niños quedarán asociados a la Pasión redentora de Cristo, en la cuál venció al Maligno y nos hizo hijos de Dios",
          "Después, el celebrante pronuncia una oración y unge en el pecho al niño con el óleo de los catecúmenos. Si son varios los bautizados, a cada uno se le unge (RBN 87).",
          "Este óleo es bendecido por el obispo cada año en la Misa Crismal, que se celebra en Semana Santa. Una de las virtudes del aceite es conservar los alimentos o los cuerpos. En el circo romano los gladiadores se untaban el dorso con oleo para estar más resbaladizos ante el enemigo, y para dar vigor a sus músculos. Ese es el significado del oleo de los catecúmenos con el que se unge el pecho: el cristiano tiene que ser alguien que conserve la fe, y alguien que luche contra el mal.",
          "Estos ritos los preside el celebrante desde la sede. Si quien preside es laico, se omite tanto el exorcismo como la unción (RBN 140 bis).",
          "Si celebra un obispo, al terminar la unción recibe la mitra y el báculo (CE 441)."
        ]
      },
      {
        "rubricHeading": "Celebración del Bautismo",
        "paragraphs": [
          "Terminada la unción, todos se dirigen al baptisterio. Si no hay baptisterio, se acercan a la fuente bautismal que se coloca cerca del presbiterio.",
          "Lo primero que hay que hacer es bendecir la materia del sacramento, es decir, el agua. Esta bendición solamente se hace fuera del Tiempo de Pascua y cuando el ministro es un clérigo (RBN 54 y 142).",
          "La fórmula de bendición del agua hace un repaso por toda la Historia de la Salvación, recordando los grandes prodigios que hizo Dios por medio del agua. Se recuerda la creación, el diluvio, la liberación de Israel por el paso por el mar Rojo, el Bautismo de Jesús, y el mandato de Jesús de ir por todo el mundo bautizando. En la parte final, el celebrante mete la mano derecha a la fuente bautismal (RBN 54).",
          "En el Tiempo de Pascua no se bendice el agua, pues se usa la bendecida en la Vigilia Pascual; pero se hace una invocación a Dios (RBN 55). Y cuando bautiza un laico que cuenta con agua bendita, también se hace una invocación a Dios (RBN 143). Pero si el laico no cuenta con agua bendita, hace una oración de bendición a Dios (RBN 142).",
          "Si celebra un obispo, para bendecir al agua deja el báculo y la mitra (CE 441).",
          "Después de la bendición del agua, tiene lugar la renuncia a Satanás y la profesión de fe. Se hace mediante un interrogatorio, en el que les pregunta a los papás y padrinos sobre su renuncia al mal y su fe. Ellos deben responder en primera persona del singular: “si renuncio” o “si creo” (RBN 145 y 146). Si el que celebra es obispo, hace las preguntas con mitra y báculo (CE 442).",
          "Posteriormente, se procede a bautizar a los niños. Si el que celebra es obispo, deja el báculo en este momento (CE 443).",
          "A los papás y padrinos de cada niño les pregunta el celebrante si quieren que el niño sea bautizado. Ellos responden afirmativamente y procede a bautizar derramando tres veces agua sobre la cabeza del niño, o sumergiendo tres veces al niño en la fuente bautismal, mientras dice la fórmula sacramental: “N., yo te bautizo en el nombre del Padre, del Hijo y del Espíritu Santo”. Cada una de las tres infusiones o inmersiones se hace tras mencionar a cada una de las Personas Divinas (RBN 148)."
        ]
      },
      {
        "rubricHeading": "Ritos ilustrativos",
        "paragraphs": [
          "Después, del bautismo, tienen lugar los ritos ilustrativos.",
          "El primero es la unción con el Santo Crisma. En la Misa Crismal de la Semana Santa, el obispo consagra (no bendice como el de los catecúmenos) el Crisma, que es aceite que es mezclado con perfume. Al contener perfume, deja un olor en el bautizado: el buen olor de Cristo del que habla San Pablo (2 Cor 2, 15). En el Antiguo Testamento a los reyes, a los sacerdotes y a los profetas se les ungía con aceite, como señal de que ejercían una misión especial dentro del pueblo: los reyes solucionaban los problemas de la gente, los profetas hablaban en nombre de Dios, y los sacerdotes tenían el deber de ofrecer sacrificios a Dios. Cristo asumió los tres roles en su persona, siendo Sacerdote, Profeta y Rey. Ahora se unge a los niños con el crisma para que, como bautizados, se haga otro Cristo y, sean profetas, reyes y adquieran el sacerdocio real.",
          "Tras decir una oración, se unge a cada neófito en la coronilla. Si hay otros clérigos, pueden ayudar al celebrante a realizar la unción, si son varios niños (RBN 62). Esta unción se omite si el que preside es laico (RBN 151).",
          "Luego, se les impone la vestidura blanca a los niños recién bautizados. Uno de los efectos del Bautismo es limpiar el pecado original de los bautizados. Ello se simboliza con la vestidura blanca que se les impone. En el Antiguo Testamento, Dios mandó a Moisés a sacrificar en la pascua un cordero que debía ser totalmente blanco, sin ninguna mancha. Cristo es el nuevo Cordero Pascual. Por ello, vistiendo a los niños de blanco se significa que se han revestido de Cristo.",
          "Tras decir una oración, se le entrega la vestidura blanca a cada niño. Es importante decir que no se admite ningún otro color (RBN 63).",
          "Posteriormente, el celebrante toma el cirio pascual y dice: “Recibe (reciban) la luz de Cristo”. Y se acerca una persona por cada niño bautizado y enciende una vela en el cirio (RBN 64). Cuando todos los bautizados tienen la vela encendida, el celebrante dice una monición.",
          "Dios es “luz de luz”, como menciona el Credo. Es lo opuesto a las tinieblas. Esta es su naturaleza. El arte representa a Dios y a los santos con una aureola, con luz alrededor del rostro. Cristo es la luz del mundo, como él mismo dijo. Por eso, en la Vigila Pascual, estando todo el templo a oscuras, se enciende el cirio pascual como símbolo de la Resurrección, de que otra vez hay luz. En el cirio, que fue bendecido e iluminado en la Vigilia Pascual, se enciende una vela, que sostienen los papás y padrinos mientras el ministro les recuerda que deben de buscar mantener viva la luz de la fe para que cuando Cristo, el Esposo, llegue al final de los tiempos, lo encuentre, como a las vírgenes prudentes de las que habla el Evangelio, con la luz encendida y lo pueda invitar a entrar al Banquete Celestial.",
          "Luego, si a la Conferencia Episcopal le parece conveniente, tiene lugar el rito del “Effeta”. “Effetá” es una de las pocas palabras que se conservan en el Evangelio en la misma lengua en que las pronunció Jesús y significa “ábrete”. La dijo Jesucristo cuando le presentaron a un sordomudo, con lo que aquel hombre pudo hablar y oír (Mc 7, 34). A decir del papa Benedicto XVI, esta palabra resume en sí toda la misión de Cristo. Él se hizo hombre para que el hombre, que por el pecado se volvió interiormente sordo y mudo, sea capaz de escuchar la voz de Dios, la voz del Amor que habla a su corazón, y de esta manera aprenda a su vez a hablar el lenguaje del amor, a comunicar con Dios y con los demás. Por este motivo la palabra y el gesto del “Effetá” han sido insertados en el rito del Bautismo, como uno de los signos que explican su significado: tocando la boca y los oídos del recién bautizado para que pronto pueda escuchar la Palabra de Dios y profesar la fe."
        ]
      },
      {
        "rubricHeading": "Rito de conclusión",
        "paragraphs": [
          "Terminados los ritos ilustrativos, si el Bautismo se hizo fuera del presbiterio, se hace una procesión hacia el altar (RBN 67). Al llegar ahí, se reza el Padrenuestro, salvo que el Bautismo se hubiera celebrado en la Misa, pues en este caso, continuará de la forma acostumbrada, a partir del ofertorio (RBN 29).",
          "En todas las plegarias eucarísticas hay una mención especial por los bautizados. En el Canon Romano, además, hay una mención especial por los padrinos.",
          "Terminada la Oración del Señor, o al final de la Misa, el clérigo bendice a las mamás (que sostienen a su hijo en brazos) a los papás y a todos los presentes con una bendición especial (RBN 70). Cuando celebra un obispo, imparte la bendición con mitra, y recibe el báculo para hacer tres veces el signo de la cruz (CE 447). Si el que preside es un laico, simplemente invoca la bendición de Dios (RBN 156).",
          "Después de la bendición es oportuno cantar el Magnificat (RBN 71).",
          "Tras el Bautismo, el párroco del lugar en donde se celebró debe anotar el nombre de los bautizados, del ministro, de los padres y de los padrinos; y del lugar y del día del nacimiento y de aquél en que se administró el sacramento (CIC 877)."
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Ritual del Bautismo de niños — Orientaciones doctrinales y pastorales",
        "url": "https://liturgiapapal.org/attachments/article/612/1%20Parte.pdf"
      },
      {
        "title": "Ritual del Bautismo de niños — Capítulo I. Bautismo de varios niños",
        "url": "https://liturgiapapal.org/attachments/article/612/2%20Parte.pdf"
      },
      {
        "title": "Ritual del Bautismo de niños — Capítulo II. Bautismo de un solo niño",
        "url": "https://liturgiapapal.org/attachments/article/612/3%20Parte.pdf"
      },
      {
        "title": "Ritual del Bautismo de niños — Capítulo III. Bautismo de un niño en peligro de muerte",
        "url": "https://liturgiapapal.org/attachments/article/612/4%20Parte.pdf"
      },
      {
        "title": "Ritual del Bautismo de niños — Capítulo IV. Para recibir en la iglesia a un niño ya bautizado",
        "url": "https://liturgiapapal.org/attachments/article/612/5%20Parte.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/876-la-confirmaci%C3%B3n.html": {
    "id": "lp-seed-11-detail",
    "title": "La Confirmación",
    "category": "Sacramentos",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/876-la-confirmaci%C3%B3n.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Confirma2.png",
    "sections": [
      {
        "paragraphs": [
          "La Confirmación es el sacramento, que imprime carácter, por el que los bautizados, avanzando por el camino de la iniciación cristiana, quedan enriquecidos con el don del Espíritu Santo y vinculados más perfectamente a la Iglesia.",
          "Para recibir la Confirmación se requiere estar bautizado (CIC 889). Se debe administrar a la edad de la discreción (a los siete años, aproximadamente), a no ser que la Conferencia Episcopal determine otra edad, o exista peligro de muerte (CIC 891) Si el fiel tiene ya uso de razón, se requiere que esté en estado de gracia (Ritual de la Confirmación, en adelante R Con, 12). Los catecúmenos adultos han de recibir la Confirmación inmediatamente después del Bautismo, en la misma celebración (R Con 3).",
          "El ministro originario de la Confirmación es el obispo. Además, tienen facultad de confirmar el administrador apostólico que no sea obispo; el presbítero, que ha recibido la misión de bautizar a un adulto o a un niño; y en peligro de muerte los párrocos y, en su ausencia, cualquier sacerdote que no tenga censura ni pena canónica (CIC 882-888).",
          "Si el número de confirmandos es muy grande, puede el obispo hacerse acompañar de presbíteros que tengan un ministerio o cargo peculiar en la diócesis, sean párrocos del lugar en que se administra, párrocos del lugar al que pertenecen los confirmandos, o presbíteros que han trabajado especialmente en la preparación catequética de los confirmandos (R Con 8, CE 456).",
          "La Confirmación se tiene normalmente dentro de la Misa, para que se manifieste más claramente la conexión de este sacramento con toda la iniciación cristiana, que alcanza su culmen en la Comunión del Cuerpo y de la Sangre de Cristo (CIC 881 y R Con 13). En esa misa se utiliza el formulario ritual correspondiente, a no ser que la Confirmación se celebre en un domingo de Adviento, Cuaresma o Pascua, o bien en una Solemnidad, en el miércoles de Ceniza o en uno de los días de Semana Santa, en que se utiliza el formulario propio de ese día. (R Con 20). De usarse el formulario ritual, se emplean ornamentos rojos o blancos (Ídem).",
          "La misa en la que se administra la Confirmación se desarrolla como de costumbre hasta el Evangelio. Una vez que es proclamado, se llaman a los confirmandos por su nombre y cada uno se acerca al presbiterio. Pero si son numerosos, no se les llama nominalmente (CE 461). Después tiene lugar la homilía. El ritual sugiere una homilía especial.",
          "Al terminar la predicación, el celebrante invita a renovar las renuncias y promesas bautismales. Si es obispo, lo hace con mitra y báculo (CE 463).",
          "Tras la renovación, si el celebrante es obispo deja la mitra y el báculo (CE 465). Posteriormente, el celebrante y todos los que se asociarán con él, extienden las manos sobre los confirmandos, y el celebrante dice la siguiente oración:"
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1013-el-sacramento-de-la-penitencia.html": {
    "id": "lp-seed-12-detail",
    "title": "El sacramento de la Penitencia",
    "category": "Sacramentos",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1013-el-sacramento-de-la-penitencia.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/0320spopeconfess.jpg",
    "sections": [
      {
        "rubricHeading": "1. El ministro del sacramento",
        "paragraphs": [
          "Solo el sacerdote es ministro de la Penitencia. Pero el carácter sacerdotal, siendo necesario, no es suficiente. Se requiere de una facultad para oír confesiones. Esta facultad se adquiere conforme al los cánones 965 a 969 y 977 del Código de Derecho Canónico (CIC, en lo sucesivo):",
          "a) Ipso iure, es decir, por propio derecho la tienen el papa y los cardenales, por el simple hecho de serlo, gozan de esa facultad. También los obispos, salvo que el obispo de una diócesis se oponga a que otro obispo escuche las confesiones en el territorio de una diócesis.",
          "b) Por oficio la tiene el ordinario del lugar, el canónigo penitenciario, el párroco, y los superiores de un instituto religioso o de una sociedad de vida apostólica clericales de derecho pontificio respecto de sus súbditos o de quienes moran una de sus casas.",
          "c) Por concesión la tienen todos los sacerdotes no comprendidos en los supuestos anteriores a quienes se los concede el ordinario del lugar; y los sacerdotes a quienes se los concede el superior de un instituto religioso o de una sociedad de vida apostólica clericales de derecho pontificio para oír las confesiones de sus súbditos o de quienes moran una de sus casas. Esta concesión debe hacerse por escrito.",
          "d) Por peligro de muerte, ante el cual cualquier sacerdote puede oír confesiones.",
          "Hay que señalar que es derecho de los fieles elegir a cualquier confesor legítimamente aprobado que prefiera, aunque sea de otro rito (CIC 991).",
          "El ministro del sacramento, el confesor, está obligado por el sigilo sacramental, de forma que no puede descubrir al penitente, de palabra o de cualquier otro modo, y por ningún motivo (CIC 983). La violación directa de esta obligación incurre en excomunión latae sententiae (es decir, automáticamente) reservada a la Sede Apostólica (CIC 1388). También tiene prohibido el ministro hacer uso, con perjuicio del penitente, de los conocimientos adquiridos en la confesión, aunque no haya peligro alguno de revelación (CIC 984). Es por ello que el maestro de novicios y su asistente, así como el rector del seminario o de otra institución educativa no deben oír confesiones sacramentales de sus alumnos residentes en la misma casa (CIC 985).",
          "También están obligados a guardar secreto el intérprete, si lo hay, y todos los que de alguna forma hayan escuchado de cualquier manera los pecados confesados en este sacramento (CIC 983). Quien viola esta obligación debe ser castigado con una pena justa, sin excluir la excomunión (CIC 1388)."
        ]
      },
      {
        "rubricHeading": "2. El penitente",
        "paragraphs": [
          "En cuanto al penitente, puede recibir este sacramento cualquier bautizado, cualquier fiel. Los fieles, llegados al uso de la razón, tienen la obligación de confesar sus pecados graves una vez al año (CIC 989).",
          "Los penitentes deben de rechazar los pecados cometidos y tener el propósito de enmienda, y deben confesar según su especie y número todos los pecados graves cometidos después del bautismo y aún no perdonados directamente por la potestad de las llaves de la Iglesia ni acusados en confesión individual, de los cuales tenga conciencia después de un examen diligente (CIC 987 y 988)."
        ]
      },
      {
        "rubricHeading": "3. Aspectos generales de la celebración",
        "paragraphs": [
          "El sacramento de la Penitencia se celebra normalmente en una iglesia u oratorio, salvo una causa justa, conforme al Ritual de la Penitencia (RR, en lo sucesivo), en donde debe asegurarse que haya confesionarios provistos de rejilla para que el penitente y confesor puedan usar libremente (RR 12).",
          "Este sacramento puede celebrarse en cualquier día y hora. Es conveniente que los fieles conozcan el día y la hora en que el sacerdote estará disponible para ejercer su ministerio (RP 13). Sin embargo, deben escuchar en confesión también fuera de esos horarios a todos los fieles que se lo pidan razonablemente (CIC 986).",
          "En cuanto a las vestiduras litúrgicas, debe ser el ordinario del lugar quien establezca cuáles deben de ser (RP 14).",
          "En el sacramento se entreveran actos del sacerdote y del penitente. Entre los actos del penitente se encuentra, en primer lugar, la contrición y la confesión de las culpas. Y entre los del sacerdote está la imposición de la satisfacción, y el dar la absolución al pecador que manifiesta su conversión (RP 5)."
        ]
      },
      {
        "rubricHeading": "4. El rito para reconciliar a un solo penitente",
        "paragraphs": [
          "Antes de la iniciar tanto el sacerdote como el penitente deben prepararse para la celebración, ante todo con la oración; y el penitente haciendo un examen.",
          "La celebración inicia con el rito de acogida. Puede el sacerdote, si lo considera, saludar con palabras de afecto al penitente. Si no se le acoge de este modo, o al final de estas palabras, el penitente hace el signo de la cruz, diciendo; “En el nombre del Padre…”. El sacerdote puede hacerse el signo de la cruz al mismo tiempo. Luego, el sacerdote invita al penitente a la confianza en Dios con una breve fórmula como “Dios, que ha iluminado nuestros corazones, te conceda un verdadero conocimiento de tus pecados y de su misericordia.”, o alguna otra de las previstas en el ritual (RP 16 y 84).",
          "Después viene la liturgia de la Palabra, en la que el sacerdote, o el mismo penitente, lee, si parece oportuno, un texto de la Sagrada Escritura como “Pongamos los ojos en el Señor Jesús, que fue entregado por nuestros pecados y resucitado para nuestra justificación.”, u otro texto de los previstos en el ritual. Sin embargo, esta lectura puede hacerse antes, durante la preparación del sacramento (RP 17 y 87).",
          "Tras la liturgia de la palabra o la acogida, el penitente confiesa sus pecados. El sacerdote, si es necesario, exhorta al penitente para que se arrepienta sinceramente de las ofensas cometidas contra Dios; si el penitente hubiese sido responsable de daño o escándalo, le ayuda a tomar la decisión de repararlos convenientemente; y finalmente le impone una satisfacción que no sólo sirva de expiación de sus pecados, sino que sea también ayuda para la vida nueva (RP 18).",
          "Inmediatamente después el penitente debe manifestar su contrición y el propósito de una vida nueva por medio de alguna de las fórmulas previstas en el ritual, y que son tomadas de la Escritura, como “Jesús, Hijo de Dios, apiádate de mí, que soy un pecador.” (RP 19 y 100).",
          "El sacerdote, después de que el penitente haya terminado su oración hace un gesto epiclético: extiende sus dos manos, o al menos la derecha, sobre la cabeza del penitente y dice la fórmula de la absolución, cuya parte esencial es: “Yo te absuelvo de tus pecados en el nombre del Padre, y del Hijo y del Espíritu Santo”. Mientras dice estas palabras el sacerdote hace la señal de la cruz sobre el penitente (RP 19).",
          "Hay que observar que el ritual indica que la absolución inicia “después que el penitente ha terminado su oración”. No se trata de un acto polifónico en el que el sacerdote dice la absolución mientras ora el penitente. El sacerdote debe esperar a que termine la oración; no pueden sobreponerse las palabras de ministro y penitente.",
          "Una vez recibida la absolución el penitente proclama la misericordia de Dios y le da gracias con una breve aclamación entre las que propone el ritual, y que son tomadas de la Escritura. Puede ser a modo de diálogo, en el que el sacerdote dice “Dad gracias al Señor, porque es bueno”, a lo que el penitente responde: “Porque es eterna su misericordia”. Después, el sacerdote despide al penitente diciéndole: “El Señor ha perdonado tus pecados. Vete en paz.” (RP 20 y 103)."
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Ritual de la Penitencia (PDF original)",
        "url": "https://liturgiapapal.org/attachments/article/844/Ritual%20de%20la%20Penitencia.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/843-celebraciones-penitenciales.html": {
    "id": "lp-seed-13-detail",
    "title": "Celebraciones penitenciales",
    "category": "Sacramentos",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/843-celebraciones-penitenciales.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/FranciscoConfesion_LOsservatoreRomano_021215.jpg",
    "sections": [
      {
        "paragraphs": [
          "La Iglesia recomienda que en el tiempo de Cuaresma se organicen celebraciones penitenciales, con el objeto de ofrecer a los fieles la posibilidad de reconciliarse y de celebrar con un corazón renovado el misterio pascual (RP, 13, CE, 262).",
          "En estas celebraciones se utiliza el rito para reconciliar a varios penitentes con confesión y absolución individual, que se encuentra en el Ritual de la Penitencia (RP, en lo sucesivo).",
          "Son ministros del sacramento los obispos y presbíteros que cuenten con licencia para oír confesiones (CIC 967-975). Pueden participar en estas celebraciones quienes deseen obtener la reconciliación sacramental, y también quienes en otro momento recibirán el sacramento (RP 22).",
          "Este rito consta de seis partes.",
          "La primera parte son los ritos iniciales. Los sacerdotes que van a escuchar las confesiones, vestidos como determine el ordinario del lugar (RP 14), se dirigen al presbiterio, mientras se entona un canto apropiado (RP 23). A llegar a la sede, quien preside saluda a los presentes, da indicaciones prácticas sobre la celebración e invita a todos a orar (RP 23, 106 y 111). Tras un momento de silencio, el que preside recita una oración (RP 111).",
          "La segunda parte es la Liturgia de la Palabra. Puede elegirse una o más lecturas (RP 24). Tras las lecturas sigue la homilía (PR 117 y 128).",
          "La tercera parte es el examen de conciencia, pues “conviene preparar la recepción de este sacramento mediante un examen de conciencia hecho a la luz de la Palabra de Dios” (CEC 1454). Para ello se guarda un tiempo de silencio en el que cada uno examina su conciencia. En vez del silencio, el sacerdote, el diácono u otro ministro puede proponer las preguntas del examen de conciencia que aparecen en el ritual (RP 129).",
          "La cuarta parte es la confesión general de los pecados. Al terminar el examen de conciencia, a invitación del diácono o de otro ministro, todos se arrodillan o se inclinan y recitan el “Yo pecador”. Luego, de pie, se hace una oración litáncia o se entona un cántico que concluye con la Oración del Señor. (RP 130)."
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Ritual de la Penitencia (PDF original)",
        "url": "https://liturgiapapal.org/attachments/article/844/Ritual%20de%20la%20Penitencia.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1008-la-comuni%C3%B3n-a-los-enfermos.html": {
    "id": "lp-seed-14-detail",
    "title": "La comunión a los enfermos",
    "category": "Sacramentos",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1008-la-comuni%C3%B3n-a-los-enfermos.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/combregars-turis-3.jpg",
    "sections": [
      {
        "paragraphs": [
          "La forma de distribuir la comunión a los enfermos está prevista en el Ritual de la Sagrada Comunión y del Culto Eucarístico Fuera de la Misa (RSCyCE, en lo sucesivo), y en el Ritual de la Unción y de la Pastoral de Enfermos (RUyCPE, en lo sucesivo).",
          "Hay que recordar que son ministros ordinarios de la sagrada comunión el obispo, el presbítero y el diácono; y son ministros extraordinarios los acólitos instituidos y también los fieles designados por el ordinario como tales (CIC 910).",
          "Puede recibir la comunión cualquier persona bautizada que cumpla con las condiciones que establece el derecho (CIC 912-917). Pero no debe intentar dársele a las personas incapacitadas para tener comida sólida o líquida en el estómago o a quienes están inconscientes.",
          "En el lugar en donde vaya a distribuirse la comunión debe prepararse una mesa decente cubierta con un mantel (RSCyCE 19). Sobre ella deben encenderse dos cirios (Ídem), salvo que las circunstancias no lo aconsejen (por ejemplo, en una habitación en la que hay oxígeno para un enfermo y haya riesgo de encender fuego). También debe colocarse un vasito con agua para las purificaciones (RSCyCE 22). Al final esa agua o bien se sume o se derrama en algún lugar conveniente (Ídem). El ministro debe llevar un purificador, que después lavará del modo acostumbrado.",
          "En caso de que quien lleve la comunión sea un clérigo, habría que colocar otro recipiente con agua, para que pueda bendecirla y rociar a los presentes, salvo que el ministro lleve el acetre y el hisopo.",
          "Si el ministro de la comunión es clérigo se reviste con alba o sobrepelliz sobre el traje talar, y lleva estola; pero si es laico lleva el vestido litúrgico tradicional en la región, o un vestido que no desdiga de este ministerio y que el ordinario apruebe (RSCyCE 20).",
          "El ministro llega con el Santísimo Sacramento a la habitación del enfermo y lo saluda a él y a los presentes diciendo “La paz del Señor a esta casa y a todos los aquí presentes (RSCyCE 56 y RUyCPE 94). Pero si el clérigo, puede decir “La paz del Señor sea con vosotros (contigo)” u otro de los saludos litúrgicos (RUyCPE 94-96)",
          "Luego coloca el Sacramento sobre la mesa y lo adora (RSCyCE 56 y RUyCPE 94)."
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/764-el-vi%C3%A1tico.html": {
    "id": "lp-seed-15-detail",
    "title": "El Viático",
    "category": "Sacramentos",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/764-el-vi%C3%A1tico.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/VIATICO1.jpg",
    "sections": [
      {
        "paragraphs": [
          "En la antigua Roma, el viático era la provisión de alimentos para un viaje. Actualmente se define como la prevención en especie o en dinero para el sustento de quien hace un viaje. De ahí que, para la Iglesia, el Viático sea el alimento que se da para emprender un viaje, el viaje definitivo a la Casa del Padre. Se trata de la Eucaristía que se le da a una persona en peligro de muerte para que la acompañe en el paso, si es llamada por Dios. La palabra viático proviene del latín, via, es decir, camino. Jesús es el Camino (Jn 14, 6): El es alimento y senda a la vez.",
          "Junto con la Santa Unción y la Penitencia constituye uno de los sacramentos que preparan para entrar en la Patria, o sacramentos que cierran la peregrinación, de la misma forma que la Eucaristía junto con el Bautismo y la Confirmación constituyen los sacramentos de la iniciación cristiana (CEC 1525).",
          "Dispone el Código de Derecho Canónico que se debe administrar el Viático a los fieles que, por cualquier motivo, se hallen en peligro de muerte; aunque ya hubieran recibido la sagrada comunión el mismo día (c. 921).",
          "Asimismo, las normas litúrgicas prevén que el Sábado Santo la Eucaristía sólo puede darse como Viático, a diferencia del Jueves Santo y del Viernes Santo, que se les puede dar la comunión a todos los enfermos.",
          "El Viático puede darse tanto en la Misa como fuera de ella. Si se da en la Misa, se emplea el formulario ritual respectivo, con ornamentos color blanco, si no hay impedimento. Esta Misa se celebra como de costumbre, con dos elementos distintos: tras el Evangelio o la homilía se hace la profesión de fe bautismal (Ritual de la Unción y de la Pastoral de Enfermos, 173); y antes o después de darle la comunión al enfermo el sacerdote dice: “El mismo te guarde y te lleve a la vida eterna.” (Ibidem, 173 y 192).",
          "Si se da fuera de Misa se el rito es similar al que se utiliza al darle la comunión a un enfermo, pero tras la Liturgia de la Palabra se hace la profesión de fe bautismal (Ritual de la Unción y de la Pastoral de Enfermos, n 188; y Ritual de la Sagrada Comunión y del Culto Eucarístico fuera de Misa, n 72). Además, antes o después de darle la comunión al enfermo, el ministro dice: “El mismo te guarde y te lleve a la vida eterna.” (Ritual de la Unción y de la Pastoral de Enfermos, n 192; y Ritual de la Sagrada Comunión y del Culto Eucarístico fuera de Misa, n 76.)",
          "Y si el que le da la comunión es presbítero hay otro cambio: tras la",
          "confesión o el acto penitencial puede concluirse con la concesión de la indulgencia plenaria en peligro de muerte, para lo cual el sacerdote dice: “En nombre de nuestro santo Padre el Papa N., te concedo indulgencia plenaria y el perdón de todos los pecados. En el nombre del Padre y del Hijo + y del Espíritu Santo.” (Ritual de la Unción y de la Pastoral de Enfermos n. 185)."
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1065-unci%C3%B3n-de-los-enfermos.html": {
    "id": "lp-seed-16-detail",
    "title": "Unción de los Enfermos",
    "category": "Sacramentos",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentos/1065-unci%C3%B3n-de-los-enfermos.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/1528575w.jpg",
    "sections": [
      {
        "paragraphs": [
          "Solo el sacerdote es ministro del sacramento de la Unción de los Enfermos (CIC 1003). Se le puede administrar a los fieles que han llegado al uso de razón que están en peligro por enfermedad o vejez. A una persona se le puede administrar en más de una ocasión si, recobrada la salud, contrae otra enfermedad o, si durante la misma enfermedad el peligro se hace mas grave (CIC 1004).",
          "El rito del sacramento inicia con un saludo del sacerdote al enfermo y a cuantos están con el (Ritual de la Unción y del Cuidado Pastoral a Enfermos, RU en lo sucesivo, n. 125). Luego, el sacerdote puede rociar con agua bendita al enfermo y a la habitación diciendo “Que esta agua nos recuerde nuestro bautismo en Cristo, que nos redimió con su muerte y resurrección” (RU 128).",
          "Luego puede dirigir unas palabras a los presentes o decir la oración: “Señor, Dios nuestro, que por medio de tu apóstol Santiago nos has dicho: «¿Está enfermo alguno de vosotros? Llame a los presbíteros de la Iglesia, y que recen sobre él, después de ungirlo con óleo, en nombre del Señor. Y la oración de fe salvará al enfermo, y el Señor lo curará, y, si ha cometido pecado, lo perdonará». Escucha la oración de quienes nos hemos reunido en tu nombre y protege misericordiosamente a N., nuestro hermano enfermo (y a todos los otros enfermos de esta casa). Por Jesucristo, nuestro Señor. R. Amén”. Acto penitencial. (RU 130)",
          "Tras esa oración, si el enfermo desea confesarse, tiene lugar la confesión sacramental. Si no, tiene lugar un acto penitencial (RU 131).",
          "Acabada la confesión o el acto penitencial tiene lugar la liturgia de la Palabra, en la que se lee algún texto de la Sagrada Escritura por uno de los presentes o por el mismo sacerdote (RU 135). A la liturgia de la Palabra le sigue una letanía, aunque la misma puede hacerse después de la Unción o en ambos momentos (RU 136).",
          "Tras la letanía (o la lectura), el sacerdote, en silencio, impone las manos sobre la cabeza del enfermo (RU 139).",
          "A la imposición de las manos sigue una oración de acción de gracias, salvo que haya que bendecir el oleo, pues en ese caso en ese momento tiene lugar la bendición del óleo (RU 139 y 140).",
          "Tras la acción de gracias o la bendición viene la santa Unción, para lo cual el sacerdote toma el santo óleo y unge al enfermo en la frente y en las manos, diciendo una sola vez: “Por esta santa Unción y por su bondadosa misericordia, te ayude el Señor con la gracia del Espíritu Santo. R. Amén. Para que, libre de tus pecados, te conceda la salvación y te conforte en tu enfermedad. R. Amén.”"
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/685-exposici%C3%B3n-y-bendici%C3%B3n-con-el-sant%C3%ADsimo-sacramento.html": {
    "id": "lp-seed-17-detail",
    "title": "Exposición y bendición con el Santísimo Sacramento",
    "category": "Sacramentales",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/685-exposici%C3%B3n-y-bendici%C3%B3n-con-el-sant%C3%ADsimo-sacramento.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/220625.jpeg",
    "sections": [
      {
        "paragraphs": [
          "El Santísimo Sacramento se expone para la adoración de los fieles de dos formas. La primera es dejando a la vista el copón. La segunda es colocando la Sagrada Forma en una custodia, para que pueda ser vista por todos. Dependiendo el tiempo en el que esté expuesto, se le llama breve o prolongada.",
          "Manda el Ritual de la Sagrada Comunión y del Culto a la Eucaristía fuera de la Misa (RSCyCE, en lo sucesivo) que, en todas las iglesia y oratorios se realice, cuando menos, una vez al año una exposición solemne del Santísimo Sacramento para que la comunidad local pueda meditar y adorar más intensamente este misterio (n. 86).",
          "Antes de la exposición, deben encenderse las velas del altar. Si se expone en la custodia, se deben encenderse cuatro o seis; si se hace en el copón, basta con que se enciendan dos. (RSCyCE n. 85). Si la exposición se hace en la custodia, debe emplearse incienso. Si se hace en copón, el uso de incienso es opcional (Ídem). Sobre el altar debe haber un mantel (RSCyCE n. 93) y, si se juzga conveniente, un corporal (CE 1108).",
          "El ministro ordinario de la exposición es el sacerdote o el diácono que al final de la adoración, antes de reservar el Sacramento, bendice al pueblo con el mismo Sacramento. (RSCyCE n. 91). Ellos visten con alba (o la sobrepelliz sobre el traje talar) y de la estola de color blanco. Si la exposición se hace con custodia, deben vestir, además, capa pluvial (RSCyCE n. 92)",
          "Cuando preside un obispo, además, usa la mitra y el báculo si tiene derecho a usarlo (CE 1104). Al obispo debe asistirlo, cuando menos, un diácono, que viste con alba, estola y dalmática (CE 1104 y 1106).",
          "Sin embargo, si la exposición sigue a continuación de una Misa, el sacerdote o el obispo pueden permanecer con la casulla.",
          "Si no hay sacerdote ni diácono, o están legítimamente impedidos, pueden exponer públicamente a la adoración de los fieles la sagrada Eucaristía el acólito y también el ministro extraordinario de la sagrada comunión u otra persona delegada por el Ordinario del lugar. Ellos no pueden dar la bendición con el Santísimo Sacramento (RSCyCE n. 91). Estos ministros lleven o la vestidura litúrgica tradicional en el país, o un vestido que el Ordinario apruebe (RSCyCE n. 92).",
          "Una vez que el pueblo se congregó, el ministro se acerca al altar. Mientras puede entonarse un canto. Cuando preside un obispo, al llegar al altar, entrega el báculo y deja la mitra (CE 1107)."
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/510-la-instituci%C3%B3n-de-ac%C3%B3litos.html": {
    "id": "lp-seed-18-detail",
    "title": "La institución de acólitos",
    "category": "Sacramentales",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/510-la-instituci%C3%B3n-de-ac%C3%B3litos.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/298_20130408103908.jpg",
    "sections": [
      {
        "paragraphs": [
          "Los acólitos son instituidos por el obispo dentro de la celebración de la Misa. Se utiliza el formulario de la Misa “por los ministros de la Iglesia”, si el día permite usarla (CE 188).",
          "Los ritos iniciales y la liturgia de la palabra, hasta el Evangelio inclusive, se realizan como de costumbre.",
          "Después del Evangelio, el obispo se sienta en la cátedra, recibe la mitra y báculo. Todos se sientan. En ese momento, un diácono dice: “Acérquense los que van a ser instituidos para el ministerio de acólitos” Luego, dice el nombre de cada uno, a lo que responden “Presente”. Tras decir presente, cada uno acerca al obispo, hace una reverencia y vuelve a su lugar (CE 813).",
          "Cuando todos han respondido, el obispo hace la homilía. Concluida, el obispo deja la mitra y todos se levantan con él. Los candidatos al acolitado se dirigen frente al obispo y se arrodillan. En ese momento, el obispo invita a todos a orar. Tras un momento de silencio, el obispo, de pie, extiende las manos y dice una oración (815).",
          "Al final de la oración, todos se sientan y el obispo revive la mitra. Uno a uno, los candidatos se acercan al obispo, quien les entrega el copón o las vinajeras. Mientras se ejecuta un salmo (CE 816).",
          "Cuando les entregó el recipiente a cada uno, sigue la oración de los fieles (o el Credo, si corresponde).",
          "Luego, los nuevos acólitos llevan el pan y el vino para la preparación de los dones y la Misa continúa como de costumbre."
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/1037-la-bendici%C3%B3n-de-la-corona-de-adviento.html": {
    "id": "lp-seed-19-detail",
    "title": "La bendición de la Corona de Adviento",
    "category": "Sacramentales",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/1037-la-bendici%C3%B3n-de-la-corona-de-adviento.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/4203826654_97f9ed3524.jpg",
    "sections": [
      {
        "paragraphs": [
          "La Corona de Adviento es un signo que expresa la alegría del tiempo de preparación a la Navidad. La luz es un símbolo de Jesucristo, luz del mundo. El encender, semana tras semana, los cuatro cirios de la corona, muestra la ascensión gradual hacia la plenitud de la luz de Navidad.",
          "No existen normas litúrgicas que determinen el color de los cirios, el orden en el que deben encenderse, ni ningún rito para el encendido semanal. Sin embargo, sí se prevé su bendición para subrayar su significado religioso (Bendicional 1235).",
          "La bendición de la corona puede realizarla un laico o un clérigo.",
          "Ésta inicia con las palabras “Nuestro auxilio es el nombre del Señor”, que dice quien preside. A ello se responde: “Que hizo el cielo y la tierra”. (Bendicional 1238). Luego, tiene lugar una monición que hace quien preside: “Al comenzar el nuevo año litúrgico vamos a bendecir esta corona con que inauguramos también el tiempo de Adviento. Sus luces nos recuerdan que Jesucristo es la luz del mundo. Su color verde significa la vida y la esperanza. El encender, semana tras semana, los cuatro cirios de la corona debe significar nuestra gradual preparación para recibir la luz de la Navidad” (Ídem).",
          "Posteriormente uno de los presentes lee un breve texto de la sagrada Escritura, por ejemplo: Is 60, 1: “¡Levántate, brilla, Jerusalén, que llega tu luz; la gloria del Señor amanece sobre ti!”. (Bendicional 1239).",
          "Luego, quien preside dice la oración de bendición con las manos juntas si es laico, y con las manos extendidas si es clérigo. La oración es la siguiente:",
          "“Oremos. La tierra, Señor, se alegra en estos días, y tu Iglesia desborda de gozo ante tu Hijo, el Señor, que se avecina como luz esplendorosa, para iluminar a los que yacemos en las tinieblas de la ignorancia, del dolor y del pecado. Lleno de esperanza en su venida, tu pueblo ha preparado esta corona con ramos del bosque y la ha adornado con luces. Ahora, pues, que vamos a empezar el tiempo de preparación para la venida de tu Hijo, te pedimos, Señor, que, mientras se acrecienta cada día el esplendor de esta corona, con nuevas luces, a nosotros nos ilumines con el esplendor de aquel que, por ser la luz del mundo, iluminará todas las oscuridades. Él que vive y reina por los siglos de los siglos.” (Bendicional 1240).",
          "Todos responden Amén. Posteriormente se enciende el primer cirio de la corona (Bendicional 1241)."
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Ver el Bendicional",
        "url": "https://liturgiapapal.org/attachments/article/968/Adviento.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/1042-la-bendici%C3%B3n-del-%C2%ABbel%C3%A9n%C2%BB-o-%C2%ABnacimiento%C2%BB.html": {
    "id": "lp-seed-20-detail",
    "title": "La bendición del «belén» o «nacimiento»",
    "category": "Sacramentales",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/sacramentales/1042-la-bendici%C3%B3n-del-%C2%ABbel%C3%A9n%C2%BB-o-%C2%ABnacimiento%C2%BB.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/938246196_924129214059087_6985826708250985020_n.jpeg",
    "sections": [
      {
        "paragraphs": [
          "La Iglesia señala que es laudable la costumbre de instalar en las casas y en las iglesias un «belén» o «nacimiento», que recuerda y ayuda a vivir el misterio de la Navidad. El mismo puede ser bendecido por un laico.",
          "Para ello se reúne la familia, y el padre o la madre de la misma dice “En el nombre del Padre, y del Hijo, y del Espíritu Santo.” Todos se santiguan y responden: “Amén”. Luego, el que dirige la celebración dice: “Alabemos y demos gracias al Señor, que tanto amó al mundo que le entregó a su Hijo”. Todos responden: “Bendito seas por siempre, Señor” (Bendicional 1246)",
          "Luego, el que dirige la oración dice: “Durante estos días contemplaremos asiduamente en nuestro hogar este pesebre y meditaremos el gran amor del Hijo de Dios, que ha querido habitar con nosotros. Pidamos, pues, a Dios que el pesebre colocado en nuestro hogar avive en nosotros la fe cristiana y nos ayude a celebrar más intensamente estas fiestas de Navidad” (Bendicional 1247).",
          "Posteriormente, Uno de los miembros de la familia lee un texto de la Sagrada Escritura, por ejemplo Lc 2, 4-7a: María dio a luz a su hijo primogénito (Bendicional 1247). Acabada la lectura de la Escritura puede tener lugar un canto. Terminado el canto o la lectura de la Palabra de Dios, se hacen unas preces para pedirle al Señor que, por su Nacimiento, proteja a esa familia (Bendicional 1250).",
          "Acabadas las preces, el que preside, con las manos juntas, dice una de las dos oraciones siguientes, a elección de la familia (Bendicional 1251).",
          "La primera es: “Señor Dios, Padre nuestro, que tanto amaste al mundo que nos entregaste a tu Hijo único nacido de María la Virgen, dígnate bendecir este nacimiento y a la comunidad cristiana que está aquí presente para que las imágenes de este Belén ayuden a profundizar en la fe a los adultos y a los niños. Te lo pedimos por Jesús, tu Hijo amado, que vive y reina por los siglos de los siglos.”",
          "La segunda es: “Oh, Dios, Padre nuestro, que tanto amaste al mundo que nos has entregado a tu único Hijo Jesús, nacido de la Virgen María, para salvarnos y llevarnos de nuevo a ti, te pedimos que con tu bendición estas imágenes del nacimiento nos ayuden a celebrar la Navidad con alegríay a ver a Cristo presente en todos los que necesitan nuestro amor. Te lo pedimos en el nombre de Jesús, tu Hijo amado, que vive y reina por los siglos de los siglos.”",
          "Al terminar cualquiera de las oraciones, todos responden “Amén”."
        ]
      }
    ],
    "pdfAttachments": [
      {
        "title": "Ver el Bendicional",
        "url": "https://liturgiapapal.org/attachments/article/968/Belen.pdf"
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/liturgia-episcopal/1028-la-introducci%C3%B3n-de-un-nuevo-p%C3%A1rroco.html": {
    "id": "lp-seed-21-detail",
    "title": "La introducción de un nuevo párroco",
    "category": "Liturgia Episcopal",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/liturgia-episcopal/1028-la-introducci%C3%B3n-de-un-nuevo-p%C3%A1rroco.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/2015_06_02_015.jpg",
    "sections": [
      {
        "paragraphs": [
          "Quien ha sido nombrado párroco tiene la cura pastoral de la parroquia desde el momento en el que toma posesión (CIC 527). Le otorga posesión el ordinario del lugar o un sacerdote delegado por éste ( Ídem ).",
          "La introducción del nuevo párroco debe hacerse en una misa. Se usa el formulario de la misa votiva del titular de la iglesia parroquial o la del Espíritu Santo, salvo que no se permita ese día (CE 1187). Con el obispo concelebra el nuevo párroco y otros presbíteros de la misma parroquia o del territorio (Ídem).",
          "El obispo y el nuevo párroco pueden ser recibidos en los límites de la parroquia y ser conducidos procesionalmente hasta la puerta de la iglesia, en donde el obispo presenta al nuevo párroco y le entrega las llaves de la iglesia; aunque esta presentación puede hacerse en los ritos iniciales de la misa, después del saludo del obispo (CE 1190).",
          "Con independencia del momento en el que se presente, tras el saludo del obispo se lee el nombramiento del párroco, y éste pronuncia el juramento de fidelidad (Ídem), para el que debe de colocar su mano sobre los Evangelios.",
          "La misa continúa como de costumbre, hasta el Evangelio, que debe ser anunciado por el nuevo párroco, quien recibe el Evangeliario del obispo y le pide la bendición (1191). Para ello habría que llevarle el Evangeliario al obispo, que se encuentra sobre el altar.",
          "Luego sigue la homilía y, concluida ésta, el párroco renueva las promesas de su ordenación sacerdotal (CE 1193). Luego, se ordena una procesión con el turiferario, la cruz, los cirios y los ministros en la cual el Obispo recorre la iglesia y a medida que va pasando por los diversos lugares que con su ministerio deben ser santificados, los confía al párroco: la sede presidencial, la capilla del Santísimo Sacramento, el bautisterio, la sede confesional. También puede invitar al párroco a que abra la puerta del tabernáculo e inciense el Sacramento. También puede incensar el bautisterio y, además, si puede hacerse cómodamente, invita al párroco a que haga sonar las campanas (CE 1194). Esto también puede hacerse antes de la misa (Ídem).",
          "En el rito de la paz, el nuevo párroco puede dar la paz a algunos fieles que representen la comunidad parroquial (CE 1196).",
          "Tras la oración después de la comunión, el obispo invita al párroco a que hable brevemente a la comunidad (CE 1197)."
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/liturgia-episcopal/233-la-bendici%C3%B3n-apost%C3%B3lica.html": {
    "id": "lp-seed-22-detail",
    "title": "La Bendición Apostólica",
    "category": "Liturgia Episcopal",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/liturgia-episcopal/233-la-bendici%C3%B3n-apost%C3%B3lica.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/Alberto-Suarez-Inda-Obispo-_11_02_13.jpg",
    "sections": [
      {
        "paragraphs": [
          "Al final de la Misa, en vez de la bendición acostumbrada, el obispo puede dar en su diócesis tres veces al año, en las fiestas solemnes que él señale, la Bendición Apostólica con la que los fieles pueden lucrar indulgencia plenaria.",
          "En estos días la liturgia tiene unas variaciones:",
          "En la monición de inicio el obispo debe de anunciar que impartirá la Bendición Apostólica e invitar a los fieles al arrepentimiento.",
          "En vez de la fórmula con la que se concluye habitualmente el acto penitencial (Dios todopoderoso tenga misericordia de nosotros…) se dice:",
          "“Por las súplicas y los méritos de la bienaventurada santa Virgen María, de los Santos Apóstoles Pedro y Pablo, y de todos los Santos, Dios omnipotente y misericordioso os conceda tiempo de verdadera y fructuosa penitencia, corazón arrepentido y perseverancia en el bien obrar, y perdonados todos vuestros pecados os conduzca a la vida eterna.” Y el pueblo responde: “Amén.”",
          "Terminada la oración después de la Comunión, el obispo recibe la mitra y el diácono anuncia la bendición con estas palabras:",
          "“El Excelentísimo Señor N., por voluntad de Dios y de la Sede Apostólica, Obispo de esta Iglesia de X, en nombre del Romano Pontífice dará la bendición con indulgencia plenaria a todos los aquí presentes que estén verdaderamente arrepentidos, se hayan confesado y recibido la Sagrada Comunión.",
          "Rogad a Dios por el Santo Padre, el papa N, por nuestro obispo N, y por la santa madre Iglesia, y haced el esfuerzo por permanecer en plena comunión con ella y en santidad de vida.”"
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/ritos-durante-el-a%C3%B1o/238-las-celebraciones-de-semana-santa.html": {
    "id": "lp-seed-23-detail",
    "title": "Guía de las celebraciones de Semana Santa",
    "category": "Ritos del Año",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/ritos-durante-el-a%C3%B1o/238-las-celebraciones-de-semana-santa.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/cardinalspalms29032026.jpg",
    "sections": [
      {
        "paragraphs": [
          "La forma en que deben de celebrarse los oficios de Semana Santa se prescriben en las rúbricas que se encuentran en el Misal Romano, que hemos publicado . Sin embargo, queremos hacer notar algunas peculiaridades de estas celebraciones."
        ]
      },
      {
        "rubricHeading": "Domingo de Ramos",
        "paragraphs": [
          "El color litúrgico de este día es el rojo. Al día siguiente vuelve el color morado, propio de la Cuaresma, hasta la Misa “In Coena Domini”.",
          "Únicamente pueden bendecirse los ramos en caso de que exista el rito previo a la Misa, ya sea con la procesión o, de forma simplificada, con una “entrada solemne”, como la llama el Misal Romano.",
          "En la forma de “entrada solemne”, el sacerdote se dirige a la puerta de la iglesia. En este lugar bendice los ramos y se proclama el Evangelio de la entrada del Señor en Jerusalén. Después del Evangelio, el sacerdote con los ministros y unos cuantos fieles se dirigen el presbiterio, en donde se celebra la misa."
        ]
      },
      {
        "rubricHeading": "Procesión",
        "paragraphs": [
          "Esta es la única celebración de la Semana Santa en la que se permite el uso de la capa pluvial, pero es opcional. Por tanto, el celebrante puede vestir alba, estola y capa pluvial. Los concelebrantes pueden vestir capa pluvial, o la casulla para la misa. Los diáconos siempre llevan la dalmática.",
          "El pueblo se congrega en una iglesia menor, o en el atrio de la iglesia a la que se va a ir en procesión. Mientras los ministros se acercan al lugar, se entona un canto. Al llegar el lugar, el celebrante comienza la misa como de costumbre, es decir, con el signo de la cruz y el saludo \"La gracia de nuestro Señor…\" u otra fórmula permitida. Luego bendice las palmas con una de las dos oraciones establecidas en el misal, y los rocía con agua bendita.",
          "Después, el celebrante, de pie, pone incienso en el turíbulo, y lo bendice. Tras ello se proclama el Evangelio. Si el celebrante no proclama el Evangelio, recibe una palma mientras se canta la aclamación antes del Evangelio.",
          "Esta proclamación del Evangelio es solemne, a diferencia de la lectura de Pasión que se hace posteriormente. De este modo, dos velas flanquean el ambón, el lector ordenado saluda al pueblo, como de costumbre, hace la señal de la cruz sobre el libro y sobre sí mismo e inciensa el Evangelio.",
          "Después del Evangelio puede haber una homilía, aunque a menudo no se realiza. Si la hay, es breve. Después de la homilía o del anuncio del Evangelio, el celebrante invita a todos a la procesión.",
          "La procesión es en la forma tradicional: el turiferario va por delante, sigue la cruz procesional acompañada de velas, después el celebrante, los demás ministros y al final el pueblo. Todos llevan sus ramos en sus manos. La cruz procesional puede adornarse con una palma amarrada con una cinta roja.",
          "En el camino a la iglesia donde se seguirá celebrado la misa deben cantarse cantos apropiados. El misal propone algunos salmos con sus antífonas.",
          "En la forma tradicional de la misa existe el rito de golpear en la puerta de la iglesia con el asta de la cruz procesional. Este rito ya no está previsto en la nueva forma."
        ]
      },
      {
        "rubricHeading": "La Misa",
        "paragraphs": [
          "En los libros litúrgicos no hay mucha claridad en cuanto al momento de la celebrante debe quitarse la capa pluvial y vestir la casulla. Sin embargo, de acuerdo con el sentido común, a la práctica del Vaticano y a lo que sucede en otras celebraciones con procesión antes de la misa, el celebrante debe dejar la pluvial y vestir la casulla hasta el final de la procesión y antes subir al altar. De manera digna, mientras todos cantan el canto de entrada, los ministros le acercan otra estola y una casulla, y las reviste. Entonces el celebrante besa el altar, lo inciensa, va a la sede y dice la oración colecta.",
          "Siguen las lecturas, tras lo cual se proclama la Pasión. Esta lectura puede hacerse a varias voces.",
          "Una voz lee lo que dice el narrador. Otra, lo que dice Jesús. La tercera, lo que dicen los demás personas. Puede haber una cuarta voz que lea lo que dicen las demás personas en “multitud”, que pueden ser todos los fieles; o bien, esto también lo puede decir la tercera voz.",
          "La lectura de la Pasión por laicos es una concesión pastoral en los lugares en donde faltan ministros ordenados. Por ello, si en la Misa no hay más ministros ordenados que el sacerdote, los laicos pueden leer la parte del narrador, y la de las demás personas y el sacerdote la parte de Jesús. En la forma tradicional los laicos no pueden nunca proclamar la Pasión.",
          "Durante la aclamación antes del Evangelio no se pone incienso en el incensario, ni las velas flanquean el ambón. Pero el celebrante sí bendice al diácono. Si no hay diácono, el celebrante no bendice ni a otro concelebrante ni a los laicos que lean.",
          "El lector que lea la parte del cronista no saluda al pueblo, ni hace la señal de la cruz sobre el libro y sobre sí mismo, y no inciensa. Después de la lectura, el ministro (sea o no ordenado) no besa el libro.",
          "Tras la lectura de la Pasión, puede haber una breve homilía. Después, la Misa continúa como de costumbre."
        ]
      },
      {
        "rubricHeading": "Misa Crismal",
        "paragraphs": [
          "La Misa Crismal siempre debe ser presidida por un obispo, y ha de ser siempre concelebrada por el presbiterio de una diócesis, porque los sacerdotes son testigos del obispo en la bendición de los óleos, y cooperadores en el ministerio del santo crisma.",
          "La Misa Crismal debe de realizarse, por norma general, el Jueves Santo por la mañana, siendo la última misa antes del Triduo Pascual. Sin embargo, si este día el clero y el pueblo no pueden reunirse fácilmente con el obispo, esta bendición puede anticiparse a otro día cercano a la Pascua, utilizando siempre la misa propia.",
          "Pero lo mejor es realizarla el Jueves Santo por la mañana como una forma de preparar la Vigilia Pascual, en la que se usará el óleo de los catecúmenos y el Santo Crisma.",
          "En esa misa también se renuevan las promesas sacerdotales por parte de los presbíteros, en memoria de la institución sacerdocio ministerial en la Última Cena.",
          "A menos de que los recipientes que contienen los aceites que serán bendecidos sean muy grandes, debe haber una mesa al frente del altar para recibirlos, pero cuidando que no se obstruya la visión del conjunto.",
          "La misa se desarrolla normalmente hasta que el anuncio del Evangelio. En su homilía, el obispo debe hablarles a los presbíteros sobre la lealtad que le prometieron y sobre la renovación pública de ese compromiso.",
          "Después de la homilía el obispo, con mitra y báculo, sentado, les pregunta a los presbíteros sobre las promesas sacerdotales, con la fórmula contenida tanto en el Pontifical Romano como en el misal.",
          "No se dice el Credo ni la oración de los fieles."
        ]
      },
      {
        "rubricHeading": "TRÍDUO PASCUAL",
        "paragraphs": [
          "Antes de la Misa de la Cena del Señor termina la Cuaresma. El Triduo Pascual no es la preparación para la Pascua. Por el contrario, ¡es la Pascua!",
          "El Misterio Pascual es la Pasión, Muerte y Resurrección de Nuestro Señor, que se conmemoran en cada celebración de los tres días. Se trata de una única celebración pascual en tres acciones rituales, lo que se demuestra con que en la Misa de la Cena del Señor y en la Celebración de la Pasión del Señor no hay ni bendición final ni despedida, pues ésta es hasta el final de la la Vigilia Pascual.",
          "Jueves Santo."
        ]
      },
      {
        "rubricHeading": "Misa de la Cena del Señor ( In coena Domini )",
        "paragraphs": [
          "Esta no es la Misa del “lavatorio de los pies”. Este solo es un rito dentro de la Misa del Señor, que quiere ser elocuente de todo lo ocurrido en la Última Cena. El rito del lavatorio de los pies, incluso, puede ser suprimido por causa justa. Esto quiere decir que no es necesario para la Misa, pero es aconsejable que se realice. En la forma tradicional, se trata de una celebración distinta a la Misa, con la lectura del Evangelio del “Mandato”, es decir, el mandato del Señor de ser serviciales, expresado en el lavado de los pies de los Apóstoles.",
          "La Misa se desarrolla como de costumbre hasta el Gloria. Durante el canto del Gloria se deben tocar las campanas del altar y de la iglesia. Terminando este himno, las campanas no volverán a sonar hasta la Vigila Pascual. En la consagración puede usarse una matraca en vez de campanas.",
          "Terminado el Gloria, los instrumentos musicales deben de usarse únicamente para acompañar el canto. Conviene, además, que los cantos se hagan “a capela”, sin acompañamiento musical, reservándolos para el Gloria de la Vigila Pascual.",
          "Después del Gloria viene la colecta, las lecturas, el Evangelio y la homilía, como se hace normalmente.",
          "Tras la homilía se realiza el rito del lavado de los pies. Se deben elegir a doce personas para este rito. Anteriormente se prescribía que fueran doce varones. Sin embargo, el papa Francisco reformó la norma y ahora se señala solamente que se lavará a personas, con lo cual se admite que participen las mujeres. Estas personas deben de colocarse en un lugar fuera del presbiterio pero que permita que sean fácilmente vistos por la asamblea.",
          "El celebrante puede retirarse la casulla a fin de que no se le moje. Solamente el obispo puede colocarse un gremial encima de la dalmática. Siguiendo la antigua tradición, el celebrante puede amarrarse una toalla, como si fuera el cíngulo.",
          "Constituye un error que el presbítero que celebre cambie la casulla por la dalmática para lavar los pies. Esto no está permitido para los presbíteros. Sólo los obispos, que deben de vestir la dalmática debajo de la casulla, pueden quitarse la casulla y quedarse con la dalmática par lavar los pies. En la forma tradicional sólo los presbíteros pueden vestir la dalmática cuando realizan la función de diáconos. Pero el presbítero “en funciones” de diácono no puede lavar los pies.",
          "Dos ministros deben ayudar al celebrante: uno con la jarra con agua y otro con el recipiente en donde caerá el agua y una toalla para secar los pies. La costumbre indica que, tras lavarles los pies, el celebrante besa el pie de las doce personas a las que se los ha lavado."
        ]
      },
      {
        "rubricHeading": "La celebración",
        "paragraphs": [
          "En la procesión de entrada no hay ni cruz ni velas. Todos los ministros caminan en dos filas. Al llegar al altar, todos hacen una reverencia, y se dirigen a sus lugares. Después, los ministros ordenados deben de postrarse, mientras que los demás fieles se arrodillan. Si hay maestros de ceremonias, estos se arrodillan aunque estén ordenados.",
          "Después, el sacerdote se levanta y va a la sede. Ahí, con las manos juntas dice una de las dos oraciones previstas en el misal, pero sin decir “Oremos” al principio.",
          "Sigue la Liturgia de la Palabra como se hace comúnmente.",
          "La lectura de la Pasión se hace igual que el Domingo de Ramos: sin bendición a quien la leerá, sin incienso ni velas, y reservando al celebrante la parte de Cristo. Después, si se considera oportuno, puede haber una breve homilía. Conviene mantener un tiempo de silencio después.",
          "En la oración universal las intenciones pueden ser propuestas por el diácono u otro presbítero desde el ambón, y el celebrante dice las oraciones desde la sede, con los brazos extendidos. Entre la intención y la oración puede pedirse a todos que se arrodillen y se levanten después de unos momentos de oración silenciosa.",
          "El la petición en la que se menciona el nombre del obispo no se dicen títulos como obispo o cardenal. Si hay un obispo auxiliar, se le menciona. Si hay varios auxiliares, se les menciona diciendo “y sus obispos auxiliares”. El obispo coadjutor es tratado como auxiliar hasta que el papa acepte la renuncia del residente.",
          "Después sigue el rito de adoración de la cruz. No se adora el objeto, sino el Misterio de la Pasión.",
          "La cruz es llevada entre dos velas por el pasillo central hasta el altar. La primera forma de llevarla es cubierta por un velo hasta el altar. Ahí solamente el celebrante la desvela gradualmente: primero descubre la parte superior, despúes el brazo derecho y finalmente la descubre totalmente. Cada vez que se desvela una parte, el sacerdote o el diácono canta “Miren el árbol de la cruz…”."
        ]
      }
    ]
  },
  "https://liturgiapapal.org/index.php/manual-de-liturgia/ritos-durante-el-a%C3%B1o/275-corpus-christi.html": {
    "id": "lp-seed-24-detail",
    "title": "Corpus Christi (Procesión y estación eucarística)",
    "category": "Ritos del Año",
    "url": "https://liturgiapapal.org/index.php/manual-de-liturgia/ritos-durante-el-a%C3%B1o/275-corpus-christi.html",
    "sourceName": "Liturgia Papal (liturgiapapal.org)",
    "imageUrl": "https://liturgiapapal.org/images/220625-2.jpeg",
    "sections": [
      {
        "paragraphs": [
          "En todas las misas que se celebran en la solemnidad del Santísimo Cuerpo y Sangre de Cristo, haya o no procesión, se dice o canta el Gloria. La Liturgia de la Palabra tiene una secuencia propia, que puede ser recitada o cantada por todos, quienes permanecen sentados, antes del aleluya. Y se dice el Símbolo.",
          "Ese día puede tener lugar una procesión con el Santísimo Sacramento al final de la misa. Para ello, es importante que, en la consagración, además de la hostia grande del celebrante, se consagre una segunda hostia grande para exponer en la custodia.",
          "Terminada la comunión se purifican los vasos sagrados y se retiran, pero se queda el corporal extendido. Luego, el celebrante (o el diácono) toma la segunda hostia grande, que no fue consumida, y la expone en la custodia, que pone sobre el corporal.",
          "Luego, el celebrante reza la oración después de la comunión y, concluida, se quita la casulla y la estola y se pone la capa pluvial y la estola que hace juego con la pluvial. Los concelebrantes pueden vestir pluvial, si hay suficientes; si no, se quedan con la casulla. El diácono se queda con la dalmática.",
          "El celebrante se dirige hacia el altar. Al llegar al altar hacen la genuflexión, y de pie, el celebrante pone incienso en dos turíbulos. Luego toma uno de éstos e inciensa el Santísimo. Mientras tanto, se canta el “Pange lingua”.",
          "Tras unos momentos de silencio, inicia la procesión. Ésta puede dirigirse hacia otra iglesia, o bien dar una vuelta por la misma iglesia y su atrio. Hasta el frente va el acólito con la cruz, rodeado por dos acólitos con velas. Le siguen los acólitos y los concelebrantes. Después van los dos turiferarios, incensando. Después sigue el celebrante principal con la custodia en las manos. A su lado caminan acólitos que portan velas. El celebrante con la custodia puede colocarse debajo de un palio que portan fieles dignamente vestidos.",
          "Durante la procesión se pueden hacer cantos eucarísticos apropiados.",
          "La procesión puede detenerse en ciertos lugares en donde se han preparado altares adornados con flores y velas, para dar la bendición con el Santísimo. Al llegar a cada uno, el celebrante deja la custodia sobre el altar, y la inciensa de rodillas, mientras todos cantan el “Tantum Ergo”. Concluido, el celebrante de rodillas dice la antífona “Les diste pan del cielo” a lo que se contesta “Que contiene en sí todo deleite”. Luego, el sacerdote se pone de pie y reza la oración “Oh Dios, que en este admirable sacramento…”, tras lo cual, toma nuevamente la custodia y da la bendición trazado una cruz griega, mientras todos están en silencio."
        ]
      }
    ]
  }
};

function normalizeRitualLookupUrl(rawUrl: string): string {
  try {
    return decodeURIComponent(rawUrl).trim().toLowerCase();
  } catch {
    return rawUrl.trim().toLowerCase();
  }
}

export function findSeedRitualDetail(
  rawUrl: string,
  fallbackMeta?: Partial<Pick<RitualSummary, 'title' | 'category' | 'summary'>>
): RitualDetail | null {
  if (LITURGIA_PAPAL_RITUAL_DETAILS_BY_URL[rawUrl]) {
    return LITURGIA_PAPAL_RITUAL_DETAILS_BY_URL[rawUrl];
  }
  const normalizedTarget = normalizeRitualLookupUrl(rawUrl);
  for (const [key, detail] of Object.entries(LITURGIA_PAPAL_RITUAL_DETAILS_BY_URL)) {
    if (normalizeRitualLookupUrl(key) === normalizedTarget) {
      return detail;
    }
  }
  if (fallbackMeta?.title) {
    const matchedSeed = LITURGIA_PAPAL_RITUALS_SEED.find(
      (s) => normalizeRitualLookupUrl(s.url) === normalizedTarget
    );
    return {
      id: matchedSeed?.id ? matchedSeed.id + '-preview' : 'ritual-preview',
      title: fallbackMeta.title,
      category: fallbackMeta.category || matchedSeed?.category || 'Sacramentos',
      url: rawUrl,
      sourceName: 'Liturgia Papal (liturgiapapal.org)',
      sections: [
        {
          rubricHeading: 'Orientación litúrgica',
          paragraphs: [
            fallbackMeta.summary ||
              matchedSeed?.summary ||
              'Texto ceremonial y rúbricas oficiales disponibles en el acervo de Liturgia Papal.',
            'Si la descarga directa tarda desde el servidor remoto, puedes consultar también el texto completo mediante el botón «Abrir en Liturgia Papal».',
          ],
        },
      ],
    };
  }
  return null;
}

export const DEFAULT_RITUAL_DETAIL: RitualDetail =
  LITURGIA_PAPAL_RITUAL_DETAILS_BY_URL[LITURGIA_PAPAL_RITUALS_SEED[9].url];
