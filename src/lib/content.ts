import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/config';
import { parseLocal } from './dates';

export const langOf = (id: string) => id.split('/')[0] as Lang;
export const slugOf = (id: string) => id.split('/').slice(1).join('/');

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function getPage(lang: Lang, name: string): Promise<any> {
  const entry = await getEntry('pages', `${lang}/${name}`);
  if (!entry) throw new Error(`Missing page copy: src/content/pages/${lang}/${name}.yml`);
  return entry.data;
}

export async function getSettings() {
  const entry = await getEntry('settings', 'site');
  if (!entry) throw new Error('Missing src/content/settings/site.yml');
  return entry.data;
}

const published = import.meta.env.PROD
  ? <T extends { data: { draft?: boolean } }>(e: T) => !e.data.draft
  : () => true;

export type Event = CollectionEntry<'events'> & { lang: Lang; slug: string; startObj: Date; endObj?: Date; hasTime: boolean };

export async function getEvents(lang?: Lang): Promise<Event[]> {
  const all = await getCollection('events', published);
  return all
    .map((e) => ({
      ...e,
      lang: langOf(e.id),
      slug: slugOf(e.id),
      startObj: parseLocal(e.data.start),
      // A start written as a plain date (e.g. 2026-04-10, for past events) shows no time.
      hasTime: typeof e.data.start === 'string' && /\d{2}:\d{2}/.test(e.data.start),
      endObj: e.data.end ? parseLocal(e.data.end) : undefined,
    }))
    .filter((e) => !lang || e.lang === lang)
    .sort((a, b) => a.startObj.getTime() - b.startObj.getTime());
}

/** An event is "upcoming" until its end (or start) has passed. */
export const isUpcoming = (e: Event, now = new Date()) => (e.endObj ?? e.startObj).getTime() >= now.getTime();

export async function counterpart<T extends Event>(
  items: T[],
  item: T,
): Promise<T | undefined> {
  return items.find((i) => i.lang !== item.lang && i.data.translationKey === item.data.translationKey);
}

