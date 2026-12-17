import rawCatalog from './catalog.json';

export interface PortalUnit {
  slug: string;
  title: string;
  description: string;
  icon: string;
  level: string;
  track: string;
  curriculumTag: string;
  color: string;
}

export interface PortalSim {
  id: string;
  title: string;
  icon: string;
  unit: string;
  lessonId: string;
  summary: string;
}

export interface PortalLesson {
  id: string;
  unit: string;
  title: string;
  order: number;
  level: string;
}

export interface PortalSite {
  key: 'fizik' | 'kimya' | 'matematik' | 'biyoloji';
  slug: string;
  name: string;
  icon: string;
  color: string;
  accent: string;
  baseUrl: string;
  repo: string;
  lsPrefix: 'af' | 'ak' | 'am' | 'ab';
  tagline: string;
  unitCount: number;
  lessonCount: number;
  simCount: number;
  units: PortalUnit[];
  sims: PortalSim[];
  lessons: PortalLesson[];
}

export const sites: PortalSite[] = rawCatalog as PortalSite[];

export const totals = {
  sites: sites.length,
  units: sites.reduce((s, x) => s + x.unitCount, 0),
  lessons: sites.reduce((s, x) => s + x.lessonCount, 0),
  sims: sites.reduce((s, x) => s + x.simCount, 0),
  generators: 300,
  flashcards: 300,
};

export const siteUrl = (site: PortalSite, path = '/') => {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${site.baseUrl}${clean}`;
};
