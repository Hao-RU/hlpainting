import './WeChat.css';
import qr from '../assets/wechat-qr.png';
import { currentLang, t } from '../lib/i18n';

/**
 * The WeChat QR block.
 *
 * Only rendered on the Chinese pages: WeChat is how most Chinese customers
 * in Sydney would rather make first contact, while on the English side it
 * would be noise. The strings exist in both languages (content/en.ts), so
 * dropping the language check is all it takes to show it everywhere.
 *
 * The hint matters more than it looks. Most visitors are already on a phone
 * and cannot scan their own screen, so it tells them to press and hold the
 * image and then pick it from the album inside WeChat.
 */
export default function WeChat({ compact = false }: { compact?: boolean }) {
  if (currentLang() !== 'zh') return null;
  const copy = t().wechat;

  return (
    <div className={`wechat ${compact ? 'wechat--compact' : ''}`}>
      <img className="wechat__qr" src={qr} alt={copy.alt} width={600} height={600} loading="lazy" />
      <div className="wechat__text">
        <span className="wechat__heading">{copy.heading}</span>
        {!compact && <p className="wechat__body">{copy.body}</p>}
        <p className="wechat__hint">{copy.hint}</p>
      </div>
    </div>
  );
}
