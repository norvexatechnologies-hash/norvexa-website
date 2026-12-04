import Link from 'next/link';
import { type Offering, findOffering, offeringHref } from '@/lib/content';
import { PageHero } from './PageHero';
import { Faq } from './Faq';
import { Cta } from './Cta';
import { JsonLd } from './JsonLd';
import { serviceLd } from '@/lib/seo';
import { Icon } from './Icons';
import { findCase } from '@/lib/cases';
import { SITE } from '@/lib/site';
import { KOCHI_FOR, KOCHI_PAGES } from '@/lib/growth';

export function OfferingPage({ o, parent }: { o: Offering; parent: { name: string; path: string } }) {
  const path = `${parent.path}${o.slug}/`;
  const x = o.extra;
  const steps: [string, string][] = x?.process ?? [['Discover', 'Goals, users, systems and success metrics.'], ['Design', 'Architecture, UX and a delivery plan.'], ['Build', 'Agile sprints with regular demos.'], ['Launch', 'Security, performance and QA sign-off.'], ['Improve', 'Monitoring, support and iteration.']];
  const kochi = KOCHI_PAGES.find((k) => k.slug === KOCHI_FOR[o.slug]);
  const cases = (x?.cases ?? []).map(findCase).filter(Boolean);
  return (
    <>
      <JsonLd data={serviceLd(o.title, o.metaDescription, path)} />
      <PageHero eyebrow={o.title} title={o.h1} lead={o.short} crumbs={[parent, { name: o.title, path }]} secondary={{ href: '#included', label: "See what's included" }} />

      <section>
        <div className="wrap split">
          <div className="prose rv">
            <h2>Overview</h2>
            {o.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            <h2 id="included">What&apos;s included</h2>
            <div className="grid2">
              {o.includes.map(([t, d], i) => (
                <div className="feat-item" key={t}><span className="ic2">{String(i + 1).padStart(2, '0')}</span><div><b>{t}</b><span>{d}</span></div></div>
              ))}
            </div>
          </div>
          <aside className="side-card rv d1">
            <span className="ic3" style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--grad-soft)', display: 'grid', placeItems: 'center', color: 'var(--blue)', marginBottom: 16 }}><Icon name={o.icon} /></span>
            <h3>Discuss your {o.title.toLowerCase()} project</h3>
            <p>Get a free 30-minute consultation with a senior Norvexa consultant.</p>
            <Link href="/contact/" className="btn btn-primary">Book an intro <span className="arr">→</span></Link>
            <Link href="/contact/" className="btn btn-ghost" style={{ marginTop: 10 }}>Request a quotation</Link>
            <ul><li>NDA before detailed discussion</li><li>You own all code and IP</li><li>Reply within one business day</li></ul>
          </aside>
        </div>
      </section>

      {x?.sections && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="prose lp-prose">
              {x.sections.map((sec) => (
                <div key={sec.h}>
                  <h2>{sec.h}</h2>
                  {sec.p?.map((t) => <p key={t.slice(0, 32)}>{t}</p>)}
                  {sec.list && <ul>{sec.list.map(([b, d]) => <li key={b}><b>{b}:</b> {d}</li>)}</ul>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {x?.pricing && (
        <section style={{ paddingTop: 0 }} id="pricing">
          <div className="wrap">
            <div className="prose lp-prose"><h2>{x.pricing.h}</h2><p>{x.pricing.intro}</p></div>
            <div className="lp-table-wrap">
              <table className="lp-table">
                <thead><tr><th scope="col">Project</th><th scope="col">Typical budget</th><th scope="col">Typical timeline</th></tr></thead>
                <tbody>{x.pricing.rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="lp-note">{x.pricing.note} <Link href="/app-cost-calculator/">Try the cost calculator</Link> or <Link href="/contact/">ask for a fixed quote</Link>.</p>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">Business impact</span><h2>Why it matters</h2></div>
          <div className="cards4">
            {o.benefits.map(([t, d], i) => (
              <div className={`mini rv d${i}`} key={t}><div className="ic2"><Icon name={(['up', 'bolt', 'check', 'lock'] as const)[i % 4]} /></div><h3 style={{ fontSize: 18, marginBottom: 8 }}>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">Technology</span><h2>Tools and platforms we use</h2></div>
          <div className="tech-chips rv">{o.tech.map((t) => <span key={t}>{t}</span>)}</div>
          <div className="proc rv" style={{ marginTop: 72 }}>
            {steps.map(([t, d], i) => (
              <div className="pstep" key={t}><div className="dot">0{i + 1}</div><h3 style={{ fontSize: 17, marginBottom: 6 }}>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {cases.length > 0 && (
        <section className="band">
          <div className="wrap">
            <div className="sec-head rv"><span className="eyebrow">Our work</span><h2>Projects we have delivered</h2></div>
            <div className="related">
              {cases.map((c) => (
                <Link key={c!.slug} href={`/case-studies/${c!.slug}/`} className="rel rv"><small>{c!.industry} · {c!.location}</small><h3>{c!.client}</h3><p>{c!.summary}</p></Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {x?.local && (
        <section>
          <div className="wrap lp-local">
            <div className="rv">
              <span className="eyebrow">Visit us</span>
              <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)', margin: '16px 0' }}>Our Kochi office at Infopark</h2>
              <address style={{ fontStyle: 'normal', fontSize: 17, lineHeight: 1.7, color: 'var(--ink2)' }}>
                <b>Norvexa Technologies Pvt Ltd</b><br />TBC, 8th Floor, Vismaya, Infopark Phase I<br />Infopark Rd, Kakkanad, Kochi, Kerala 682042
              </address>
              <p style={{ margin: '16px 0' }}><a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a> · <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              <p style={{ color: 'var(--muted)' }}>Monday to Friday, 9:00 to 18:00 IST. Meetings at our office, at yours anywhere in Kochi, or online.</p>
              <a className="btn btn-ghost" href="https://www.google.com/maps/search/?api=1&query=Norvexa+Technologies+Infopark+Kochi" target="_blank" rel="noopener">Get directions</a>
            </div>
            <iframe className="lp-map rv d1" title="Map of Norvexa Technologies, Infopark Kochi" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Norvexa+Technologies,+Infopark+Phase+1,+Kakkanad,+Kochi&output=embed" />
          </div>
        </section>
      )}

      <section style={{ paddingTop: 0 }}>
        <div className="wrap faq-grid">
          <div className="rv"><span className="eyebrow">FAQ</span><h2 style={{ fontSize: 'clamp(30px,4vw,44px)', margin: '16px 0' }}>{o.title}: common questions</h2></div>
          <div className="rv d1"><Faq faqs={o.faqs} /></div>
        </div>
      </section>

      <section className="band" style={{ paddingBottom: 0, borderBottom: 0 }}>
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">Related</span><h2>Related services</h2></div>
          <div className="related">
            {o.related.map((s) => findOffering(s)).filter(Boolean).map((r) => (
              <Link key={r!.slug} href={offeringHref(r!.slug)} className="rel rv"><small>{offeringHref(r!.slug).startsWith('/ai') ? 'AI solution' : 'Service'}</small><h3>{r!.title}</h3><p>{r!.short}</p></Link>
            ))}
            {kochi && parent.path !== '/kochi/' && (
              <Link href={`/kochi/${kochi.slug}/`} className="rel rv"><small>Based in Kerala?</small><h3>{kochi.title}</h3><p>Our Infopark team, local projects and prices in rupees.</p></Link>
            )}
            {x?.links?.map((l) => (
              <Link key={l.href} href={l.href} className="rel rv"><small>Also see</small><h3>{l.label}</h3><p>Read more →</p></Link>
            ))}
          </div>
        </div>
        <Cta title={`Let's talk about ${o.title.toLowerCase()}.`} />
      </section>
    </>
  );
}
