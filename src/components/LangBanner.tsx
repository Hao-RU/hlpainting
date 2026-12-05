import { useState } from 'react';
import { Languages, X } from 'lucide-react';
import './LangBanner.css';
import { currentLang, currentPath, localise, otherLang, t, type Lang } from '../lib/i18n';

const DISMISSED = 'polaris-lang-prompt-dismissed';

/**
 * Whether to offer the other language. Answered once, when the component first
 * renders in the browser. During the build there is no navigator, so it is
 * false and the banner stays out of the prerendered HTML — which is what we
 * want: Google should see the page's own language, not an offer to leave it.
 */
function shouldOffer(other: Lang): boolean {
  if (typeof navigator === 'undefined') return false;
  try {
    if (localStorage.getItem(DISMISSED) === '1') return false;
  } catch {
    // Private browsing can refuse storage; then we simply offer it again.
  }
  const prefers = navigator.languages?.length ? navigator.languages : [navigator.language];
  const wantsZh = prefers.some((l) => l?.toLowerCase().startsWith('zh'));
  return other === 'zh' ? wantsZh : !wantsZh;
}

/**
 * A quiet offer, shown once, to a reader whose browser is set to the other
 * language: "本网站有中文版本".
 *
 * It is a link, never a redirect. Sending visitors to another language
 * automatically hides one version of the site from Google (the crawler would
 * only ever reach one of them) and takes the choice away from someone who
 * deliberately opened the English page. So the banner only renders in the
 * browser, after the page has loaded, and never in the prerendered HTML.
 */
export default function LangBanner() {
  const other = otherLang(currentLang());
  const copy = t().langBanner;
  const [show, setShow] = useState(() => shouldOffer(other));

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(DISMISSED, '1');
    } catch {
      // Nothing to do; the banner just appears again next visit.
    }
  };

  if (!show) return null;

  return (
    <div className="langbanner" role="region" aria-label={copy.text}>
      <Languages size={18} aria-hidden="true" />
      <span className="langbanner__text">{copy.text}</span>
      <a className="langbanner__action" href={localise(currentPath(), other)} hrefLang={other === 'zh' ? 'zh-Hans' : 'en-AU'}>
        {copy.action}
      </a>
      <button type="button" className="langbanner__close" onClick={close} aria-label={copy.dismiss}>
        <X size={16} />
      </button>
    </div>
  );
}
