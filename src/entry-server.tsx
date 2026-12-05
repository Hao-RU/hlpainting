// Draws the pages to HTML at build time (scripts/prerender.mjs), so Google and
// a slow phone get the full page before any script runs.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { setSsrPath, copyFor, HTML_LANG, HREFLANG, OG_LOCALE, LANGS, localise } from './lib/i18n';
import { BUSINESS } from './lib/business';
import { SUBURBS, suburbIn } from './lib/suburbs';

export { prerenderPages } from './lib/suburbs';

/**
 * Everything scripts/prerender.mjs needs, gathered into one lowercase export.
 * It is a single object rather than a set of named exports because an exported
 * CONST_IN_CAPS reads as a React component to the react-refresh lint rule, and
 * this file is a build entry point that is never hot-reloaded.
 */
export const buildMeta = {
  copyFor,
  HTML_LANG,
  HREFLANG,
  OG_LOCALE,
  LANGS,
  localise,
  BUSINESS,
  SUBURBS,
  suburbIn,
};

export function render(path: string): string {
  setSsrPath(path);
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
