import type { Metadata } from 'next';

const origin = 'https://observatorioeuroace.com';
const names = { es: 'Observatorio EUROACE', pt: 'Observatório EUROACE', en: 'EUROACE Observatory' };
type Lang = keyof typeof names;
export type PageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function pageLanguage({ searchParams }: PageProps): Promise<Lang> {
  const { lang } = await searchParams;
  const first = Array.isArray(lang) ? lang[0] : lang;
  return first === 'pt' || first === 'en' ? first : 'es';
}

const pages = {
  "/": {
    "es": {
      "title": "Cooperación transfronteriza España-Portugal",
      "description": "Investigación, noticias e indicadores sobre emprendimiento, economía, energía y competitividad en Extremadura, Alentejo y Centro de Portugal."
    },
    "pt": {
      "title": "Cooperação transfronteiriça Espanha-Portugal",
      "description": "Investigação, notícias e indicadores sobre empreendedorismo, economia, energia e competitividade na Extremadura, no Alentejo e no Centro de Portugal."
    },
    "en": {
      "title": "Spain–Portugal cross-border cooperation",
      "description": "Research, news and indicators on entrepreneurship, the economy, energy and competitiveness in Extremadura, Alentejo and Central Portugal."
    }
  },
  "/observatorio": {
    "es": {
      "title": "Sobre el proyecto",
      "description": "Conoce los objetivos, socios y financiación del Observatorio de Cooperación Transfronteriza EUROACE."
    },
    "pt": {
      "title": "Sobre o projeto",
      "description": "Conheça os objetivos, parceiros e financiamento do Observatório de Cooperação Transfronteiriça EUROACE."
    },
    "en": {
      "title": "About the project",
      "description": "Learn about the goals, partners and funding of the EUROACE Cross-Border Cooperation Observatory."
    }
  },
  "/actividades": {
    "es": {
      "title": "Actividades",
      "description": "Explora las líneas de trabajo y las actividades de investigación del Observatorio EUROACE."
    },
    "pt": {
      "title": "Atividades",
      "description": "Explore as áreas de trabalho e as atividades de investigação do Observatório EUROACE."
    },
    "en": {
      "title": "Activities",
      "description": "Explore the research areas and activities of the EUROACE Observatory."
    }
  },
  "/publicaciones": {
    "es": {
      "title": "Publicaciones",
      "description": "Consulta los estudios e informes del Observatorio EUROACE sobre las tres regiones fronterizas."
    },
    "pt": {
      "title": "Publicações",
      "description": "Consulte os estudos e relatórios do Observatório EUROACE sobre as três regiões fronteiriças."
    },
    "en": {
      "title": "Publications",
      "description": "Find EUROACE studies and reports on the three border regions."
    }
  },
  "/actualidad": {
    "es": {
      "title": "Actualidad",
      "description": "Sigue las noticias del Observatorio EUROACE y de las instituciones que colaboran en el proyecto."
    },
    "pt": {
      "title": "Notícias",
      "description": "Acompanhe as notícias do Observatório EUROACE e das instituições parceiras."
    },
    "en": {
      "title": "News",
      "description": "Read the latest news from the EUROACE Observatory and its partners."
    }
  },
  "/eventos": {
    "es": {
      "title": "Eventos",
      "description": "Consulta la agenda de seminarios, talleres y encuentros de cooperación transfronteriza."
    },
    "pt": {
      "title": "Eventos",
      "description": "Consulte a agenda de seminários, oficinas e encontros de cooperação transfronteiriça."
    },
    "en": {
      "title": "Events",
      "description": "Browse the calendar of cross-border seminars, workshops and meetings."
    }
  },
  "/analytics": {
    "es": {
      "title": "EUROACE Analytics",
      "description": "Descubre qué indicadores regionales reunirá la plataforma de datos EUROACE Analytics."
    },
    "pt": {
      "title": "EUROACE Analytics",
      "description": "Descubra os indicadores regionais que a plataforma EUROACE Analytics irá reunir."
    },
    "en": {
      "title": "EUROACE Analytics",
      "description": "Discover the regional indicators planned for the EUROACE Analytics data platform."
    }
  },
  "/contacto": {
    "es": {
      "title": "Contacto",
      "description": "Contacta con la coordinación del Observatorio EUROACE y consulta las entidades participantes."
    },
    "pt": {
      "title": "Contacto",
      "description": "Contacte a coordenação do Observatório EUROACE e consulte as entidades participantes."
    },
    "en": {
      "title": "Contact",
      "description": "Contact the EUROACE coordination team and find the institutions involved."
    }
  }
} as const;

export function metadataFor(path: keyof typeof pages, lang: Lang): Metadata {
  const base = origin + path;
  const languages = { es: base, pt: base + '?lang=pt', en: base + '?lang=en', 'x-default': base };
  const url = languages[lang];
  const copy = pages[path][lang];
  const title = path === '/' ? names[lang] + ' | ' + copy.title : copy.title + ' | ' + names[lang];
  const description = copy.description;
  const image = origin + '/brand/euroace-' + (lang === 'pt' ? 'pt' : 'es') + '.png';
  return {
    title, description,
    robots: { index: true, follow: true },
    alternates: { canonical: url, languages },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    openGraph: { type: 'website', title, description, url, siteName: names[lang],
      images: [{ url: image, width: 1200, height: 630, alt: names[lang] }],
      locale: { es: 'es_ES', pt: 'pt_PT', en: 'en_GB' }[lang] },
  };
}
