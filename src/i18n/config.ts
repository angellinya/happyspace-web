export const locales = ['tr', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'tr';

export const htmlLang: Record<Lang, string> = { tr: 'tr', en: 'en' };
export const ogLocale: Record<Lang, string> = { tr: 'tr_TR', en: 'en_GB' };
export const intlLocale: Record<Lang, string> = { tr: 'tr-TR', en: 'en-GB' };
export const timeZone = 'Europe/Istanbul';

/**
 * Localised URL map. Each page key resolves to a language-specific path so the
 * language switcher can keep visitors on the equivalent page.
 */
export const routes = {
  home: { tr: '/', en: '/en/' },
  about: { tr: '/hakkimizda/', en: '/en/about/' },
  experiences: { tr: '/deneyimler/', en: '/en/experiences/' },
  club: { tr: '/club/', en: '/en/club/' },
  events: { tr: '/etkinlikler/', en: '/en/events/' },
  corporate: { tr: '/kurumsal/', en: '/en/corporate/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
  privacy: { tr: '/gizlilik/', en: '/en/privacy/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export const path = (key: RouteKey, lang: Lang) => routes[key][lang];

export const eventPath = (slug: string, lang: Lang) => `${routes.events[lang]}${slug}/`;

export type Alternates = Partial<Record<Lang, string>>;
export const alternatesFor = (key: RouteKey): Alternates => ({ ...routes[key] });
