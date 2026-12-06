import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle, Send, Phone, Clock, ShieldCheck, Palette } from 'lucide-react';
import { THANKS_PAGE, isThanksPage, sendRequest, tidyOldPath, track } from '../lib/site';
import { currentLang, href, t } from '../lib/i18n';
import WeChat from '../components/WeChat';
import '../components/QuoteForm.css';
import './RequestPage.css';

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  suburb: '',
  service: '',
  property: '',
  timing: '',
  message: '',
};

const POINT_ICONS = [ShieldCheck, Palette, Clock];

export default function RequestPage() {
  const [data, setData] = useState(EMPTY);
  const [bot, setBot] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(isThanksPage);
  const [error, setError] = useState('');
  const copy = t().request;

  useEffect(() => {
    tidyOldPath();
    const back = () => setDone(isThanksPage());
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);

  useEffect(() => {
    // The prerendered page already carries the right title; this keeps it
    // correct after the form is sent and the address becomes /thank-you.
    document.title = done ? copy.thanksTitle : copy.metaTitle;
  }, [done, copy]);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setData(d => ({ ...d, [e.target.name]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    const fields: Record<string, string> = {
      request: 'Quote',
      name: data.name,
      email: data.email,
      phone: data.phone,
      suburb: data.suburb,
      service: data.service,
      property: data.property,
      timing: data.timing,
      message: data.message,
    };
    try {
      await sendRequest(fields, bot);
      track('quote_request', { service: data.service });
      // A real address for the thank-you, so Google Ads can count it
      window.history.pushState(null, '', href(THANKS_PAGE));
      setDone(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError(copy.error);
    } finally {
      setSending(false);
    }
  };

  const firstName = data.name.trim().split(/\s+/)[0];

  return (
    <main className="request">
      <header className="request__head">
        <div className="container">
          <span className="section-label">{copy.label}</span>
          <h1 className="request__title">{copy.title}</h1>
          <p className="request__lead">{copy.lead}</p>
        </div>
      </header>

      <div className="container request__body">
        <div className="request__panel">
          {done ? (
            <div className="quote__success request__success">
              <CheckCircle size={48} />
              <h2>{firstName ? copy.successTitleNamed(firstName) : copy.successTitle}</h2>
              <p>{copy.successBody}</p>
              <a href={href('/')} className="btn btn-primary">{copy.successBack}</a>
            </div>
          ) : (
            <form className="quote__form" name="quote" onSubmit={submit}>
              <p hidden>
                <label>
                  {copy.botLabel} <input name="bot-field" value={bot} onChange={e => setBot(e.target.value)} />
                </label>
              </p>

              <div className="quote__row">
                <div className="quote__field">
                  <label htmlFor="rq-name">{copy.fields.name}</label>
                  <input id="rq-name" name="name" autoComplete="name" placeholder={copy.fields.namePlaceholder} value={data.name} onChange={set} required />
                </div>
                <div className="quote__field">
                  <label htmlFor="rq-phone">{copy.fields.phone}</label>
                  <input id="rq-phone" name="phone" type="tel" autoComplete="tel" placeholder={copy.fields.phonePlaceholder} value={data.phone} onChange={set} required />
                </div>
              </div>

              <div className="quote__row">
                <div className="quote__field">
                  <label htmlFor="rq-email">{copy.fields.email}</label>
                  <input id="rq-email" name="email" type="email" autoComplete="email" placeholder={copy.fields.emailPlaceholder} value={data.email} onChange={set} required />
                </div>
                <div className="quote__field">
                  <label htmlFor="rq-suburb">{copy.fields.suburb}</label>
                  <input id="rq-suburb" name="suburb" autoComplete="address-level2" placeholder={copy.fields.suburbPlaceholder} value={data.suburb} onChange={set} required />
                </div>
              </div>
              <div className="quote__row">
                <div className="quote__field">
                  <label htmlFor="rq-service">{copy.fields.service}</label>
                  <select id="rq-service" name="service" value={data.service} onChange={set} required>
                    <option value="" disabled>{copy.fields.choose}</option>
                    {copy.services.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="quote__field">
                  <label htmlFor="rq-property">{copy.fields.property}</label>
                  <select id="rq-property" name="property" value={data.property} onChange={set}>
                    <option value="">{copy.fields.choose}</option>
                    {copy.property.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="quote__field">
                <span className="request__label" id="rq-timing-l">{copy.fields.timing}</span>
                <div className="request__chips" role="radiogroup" aria-labelledby="rq-timing-l">
                  {copy.timing.map(opt => (
                    <label key={opt} className={`request__chip ${data.timing === opt ? 'is-on' : ''}`}>
                      <input type="radio" name="timing" value={opt} checked={data.timing === opt} onChange={set} />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
              <div className="quote__field">
                <label htmlFor="rq-message">{copy.fields.message}</label>
                <textarea id="rq-message" name="message" rows={5} placeholder={copy.fields.messagePlaceholder} value={data.message} onChange={set} required />
              </div>
              {error && <p className="quote__error">{error}</p>}
              <button type="submit" className="btn btn-primary quote__submit" disabled={sending}>
                {sending ? copy.submitting : copy.submit}
                {!sending && <Send size={16} />}
              </button>
              <p className="request__fine">{copy.fine}</p>
            </form>
          )}
        </div>

        <aside className="request__side">
          <div className="request__card">
            <h2>{copy.nextHeading}</h2>
            <ol className="request__steps">
              {copy.next.map((rest, i) => (
                <li key={i}><b>{copy.nextBold[i]}</b>{rest}</li>
              ))}
            </ol>
          </div>
          <ul className="request__points">
            {copy.points.map((p, i) => {
              const Icon = POINT_ICONS[i] ?? ShieldCheck;
              return <li key={p}><Icon size={18} /> {p}</li>;
            })}
          </ul>
          <div className="request__call">
            <p>{copy.callHeading}</p>
            <a href="tel:0403764216"><Phone size={18} /> 0403 764 216</a>
          </div>
          {/* Chinese pages only, where WeChat is usually how someone would
              rather get in touch. Guarded here as well as inside WeChat so
              the card itself does not render as an empty box in English. */}
          {currentLang() === 'zh' && (
            <div className="request__card">
              <WeChat />
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
