// Language handling for the bilingual site.
//
// English lives at the root (/, /painters, /get-a-quote) and Chinese lives
// under /zh (/zh, /zh/painters, /zh/get-a-quote). Separate addresses, not a
// switch held in memory, so Google can crawl and index both versions and so a
// Chinese page can be linked to and shared on its own.
//
// Slugs stay in English on both sides (/zh/painters/chatswood) because that
// keeps each pair of pages matched one to one for hreflang, and keeps the
// addresses readable when they are pasted into WeChat or a text message.

import type { Copy } from '../content/types';
import { EN } from '../content/en';
import { ZH } from '../content/zh';

export type Lang = 'en' | 'zh';

export const LANGS: Lang[] = ['en', 'zh'];
export const DEFAULT_LANG: Lang = 'en';
export const ZH_PREFIX = '/zh';

/** What goes in <html lang="...">. */
export const HTML_LANG: Record<Lang, string> = { en: 'en-AU', zh: 'zh-Hans' };

/** What goes in <link rel="alternate" hreflang="..."> and og:locale. */
export const HREFLANG: Record<Lang, string> = { en: 'en-AU', zh: 'zh-Hans' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_AU', zh: 'zh_CN' };

/** The label on the toggle, always written in the language it switches to. */
export const LANG_LABEL: Record<Lang, string> = { en: 'EN', zh: '中文' };
export const LANG_NAME: Record<Lang, string> = { en: 'English', zh: '简体中文' };

const COPY: Record<Lang, Copy> = { en: EN, zh: ZH };

// While pages are drawn to HTML at build time there is no window, so the build
// says which page it is drawing.
let ssrPath: string | null = null;

export function setSsrPath(path: string): void {
  ssrPath = path;
}

/** The whole path, language prefix and all: /zh/painters/chatswood. */
export function currentPath(): string {
  const raw = ssrPath ?? (typeof window === 'undefined' ? '/' : window.location.pathname);
  return raw.replace(/\/+$/, '') || '/';
}

/** Which language a path is in. */
export function langFromPath(path: string): Lang {
  return path === ZH_PREFIX || path.startsWith(`${ZH_PREFIX}/`) ? 'zh' : 'en';
}

/** A path with its language prefix taken off: /zh/painters -> /painters. */
export function basePath(path: string): string {
  if (path === ZH_PREFIX) return '/';
  if (path.startsWith(`${ZH_PREFIX}/`)) return path.slice(ZH_PREFIX.length) || '/';
  return path;
}

/** The same page in a given language: ('/painters', 'zh') -> '/zh/painters'. */
export function localise(path: string, lang: Lang): string {
  const base = basePath(path);
  if (lang === 'en') return base;
  return base === '/' ? ZH_PREFIX : `${ZH_PREFIX}${base}`;
}

/** The language of the page being shown. */
export function currentLang(): Lang {
  return langFromPath(currentPath());
}

/** The current page's path without its language prefix. */
export function currentBasePath(): string {
  return basePath(currentPath());
}

/** The copy for the page being shown. */
export function t(): Copy {
  return COPY[currentLang()];
}

/** The copy for a named language, for the build. */
export function copyFor(lang: Lang): Copy {
  return COPY[lang];
}

/**
 * A link that stays in the language the reader is already in. Every internal
 * link on the site goes through here, so a Chinese reader never falls back to
 * an English page by following the nav.
 */
export function href(path: string): string {
  return localise(path, currentLang());
}

/** The other language, for the toggle. */
export function otherLang(lang: Lang = currentLang()): Lang {
  return lang === 'en' ? 'zh' : 'en';
}
