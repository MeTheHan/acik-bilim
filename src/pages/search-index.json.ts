import type { APIRoute } from 'astro';
import { sites, siteUrl } from '../data/catalog';

export const GET: APIRoute = () => {
  const items: {
    t: 'u' | 'l' | 's';
    k: string;
    site: string;
    icon: string;
    color: string;
    title: string;
    sub: string;
    href: string;
  }[] = [];

  for (const s of sites) {
    for (const u of s.units) {
      items.push({
        t: 'u',
        k: s.key,
        site: s.name,
        icon: u.icon,
        color: s.color,
        title: u.title,
        sub: `${s.name} · ${u.curriculumTag}`,
        href: siteUrl(s, `/konular/${u.slug}/`),
      });
    }
    for (const l of s.lessons) {
      items.push({
        t: 'l',
        k: s.key,
        site: s.name,
        icon: s.icon,
        color: s.color,
        title: l.title,
        sub: `${s.name} · Ders (${l.level})`,
        href: siteUrl(s, `/ders/${l.id}/`),
      });
    }
    for (const sim of s.sims) {
      items.push({
        t: 's',
        k: s.key,
        site: s.name,
        icon: sim.icon,
        color: s.color,
        title: sim.title,
        sub: `${s.name} · Simülasyon — ${sim.summary}`,
        href: siteUrl(s, `/ders/${sim.lessonId}/`),
      });
    }
  }

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
