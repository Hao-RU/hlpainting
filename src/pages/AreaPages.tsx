import { ArrowRight, Award, ClipboardList, MapPin, Palette, Phone, UserRound } from 'lucide-react';
import './AreaPages.css';
import { QUOTE_PAGE } from '../lib/site';
import { currentLang, href, t } from '../lib/i18n';
import { AREAS_PAGE, REGIONS, SUBURBS, suburbBySlug, suburbIn, suburbPath, type Suburb } from '../lib/suburbs';

const PROMISE_ICONS = [Award, UserRound, ClipboardList, Palette];

function Promises() {
  const promises = t().area.promises;
  return (
    <ul className="area__promises">
      {promises.map(({ title, text }, i) => {
        const Icon = PROMISE_ICONS[i] ?? Award;
        return (
          <li key={title}>
            <Icon size={20} />
            <span>
              <b>{title}</b>
              {text}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function Ask({ place }: { place: string }) {
  const copy = t().area;
  return (
    <div className="area__ask">
      <h2>{copy.askTitle(place)}</h2>
      <p>{copy.askBody}</p>
      <div className="area__ask-btns">
        <a href={href(QUOTE_PAGE)} className="btn btn-primary btn--lg">
          {copy.askQuote} <ArrowRight size={18} />
        </a>
        <a href="tel:0403764216" className="btn btn-outline btn--lg area__call">
          <Phone size={18} /> 0403 764 216
        </a>
      </div>
    </div>
  );
}

export function SuburbPage({ suburb }: { suburb: Suburb }) {
  const lang = currentLang();
  const copy = t().area;
  const s = suburbIn(suburb, lang);
  const near = suburb.nearby
    .map(suburbBySlug)
    .filter((n): n is Suburb => n !== undefined)
    .map((n) => ({ path: suburbPath(n), ...suburbIn(n, lang) }));

  return (
    <main className="area">
      <header className="area__head">
        <div className="container">
          <a className="area__crumb" href={href(AREAS_PAGE)}>
            <MapPin size={14} /> {copy.crumb} · {copy.regions[s.region] ?? s.region}
          </a>
          <h1 className="area__title">{copy.suburbTitle(s.name, s.englishName, s.alias)}</h1>
          <p className="area__lead">{s.summary}</p>
          <div className="area__head-btns">
            <a href={href(QUOTE_PAGE)} className="btn btn-primary btn--lg">
              {copy.getQuote} <ArrowRight size={18} />
            </a>
            <a href="tel:0403764216" className="area__head-call">
              <Phone size={16} /> 0403 764 216
            </a>
          </div>
        </div>
      </header>

      <div className="container area__body">
        <article className="area__main">
          <section>
            <h2>{copy.homesHeading(s.name)}</h2>
            <p>{s.homes}</p>
          </section>
          <section>
            <h2>{copy.approachHeading}</h2>
            <p>{s.approach}</p>
          </section>
          <section>
            <h2>{copy.focusHeading(s.name)}</h2>
            <ul className="area__focus">
              {s.focus.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
          <Ask place={s.name} />
        </article>

        <aside className="area__side">
          <div className="area__card">
            <h2>{copy.promisesHeading}</h2>
            <Promises />
          </div>
          {near.length > 0 && (
            <div className="area__card">
              <h2>{copy.nearbyHeading}</h2>
              <ul className="area__near">
                {near.map((n) => (
                  <li key={n.slug}>
                    <a href={href(n.path)}>{copy.nearbyLink(copy.placeLabel(n.name, n.englishName, n.alias))}</a>
                  </li>
                ))}
              </ul>
              <a className="area__all" href={href(AREAS_PAGE)}>
                {copy.allAreas} <ArrowRight size={14} />
              </a>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}

export function AreasPage() {
  const lang = currentLang();
  const copy = t().area;

  return (
    <main className="area">
      <header className="area__head">
        <div className="container">
          <span className="area__crumb">
            <MapPin size={14} /> {copy.listCrumb}
          </span>
          <h1 className="area__title">{copy.listTitle}</h1>
          <p className="area__lead">{copy.listLead}</p>
        </div>
      </header>

      <div className="container area__body">
        <article className="area__main">
          <div className="area__regions">
            {REGIONS.map((r) => (
              <section key={r} className="area__region">
                <h2>{copy.regions[r] ?? r}</h2>
                <ul>
                  {SUBURBS.filter((s) => s.region === r).map((s) => {
                    const l = suburbIn(s, lang);
                    return (
                      <li key={s.slug}>
                        <a href={href(suburbPath(s))}>
                          {copy.placeLabel(l.name, l.englishName, l.alias)} <ArrowRight size={14} />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          <p className="area__else">{copy.listElse}</p>
          <Ask place={copy.listAskPlace} />
        </article>
        <aside className="area__side">
          <div className="area__card">
            <h2>{copy.promisesHeading}</h2>
            <Promises />
          </div>
        </aside>
      </div>
    </main>
  );
}
