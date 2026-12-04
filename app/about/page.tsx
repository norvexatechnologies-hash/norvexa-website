import Link from 'next/link';
import { PEOPLE } from '@/lib/content';
import { Leadership } from '@/components/Leadership';
import { Offices } from '@/components/Offices';
import { pageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Cta } from '@/components/Cta';
import { JsonLd } from '@/components/JsonLd';
import { abs, SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'About Norvexa: Leadership & Global Offices',
  description: 'Meet the leadership of Norvexa Technologies, an AI and software development company in Kochi with offices in the UK, Finland, USA and UAE.',
  path: '/about/',
});

const confirmed = PEOPLE;

export default function Page() {
  return (
    <>
      {confirmed.length > 0 && <JsonLd data={confirmed.map((p) => ({ '@context': 'https://schema.org', '@type': 'Person', name: p.name, jobTitle: p.role, worksFor: { '@id': abs('/#organization') }, ...(p.photo ? { image: abs(p.photo) } : {}), ...(p.linkedin ? { sameAs: [p.linkedin] } : {}) }))} />}
      <PageHero eyebrow="About Norvexa" title="We put AI and modern software to work for growing businesses." lead="Norvexa Technologies Pvt. Ltd. is an AI consulting, software engineering and digital transformation partner. We help companies across the world turn technology into measurable business results." crumbs={[{ name: 'About', path: '/about/' }]} />
      <section>
        <div className="wrap">
          <div className="cards3">
            {[['Our vision', 'A world where every growing business can use AI and modern software as effectively as the largest enterprises.'], ['Our mission', 'To design, build and run AI and software that save time, reduce errors and create new growth for our clients, safely and transparently.'], ['Our promise', 'Clear communication, honest advice, secure delivery and full ownership of everything we build for you.']].map(([t, p], i) => (
              <div className={`card rv ${['', 'd1', 'd2'][i]}`} key={t}><span className="eyebrow">0{i + 1}</span><h2 style={{ fontSize: 24, margin: '16px 0 10px' }}>{t}</h2><p style={{ marginBottom: 0 }}>{p}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section id="company-facts">
        <div className="wrap split">
          <div className="rv">
            <span className="eyebrow">Company facts</span>
            <h2 style={{ fontSize: 'clamp(28px,3.6vw,40px)', margin: '16px 0' }}>Norvexa Technologies at a glance.</h2>
            <p style={{ color: 'var(--ink2)', fontSize: 17 }}>Norvexa Technologies Pvt. Ltd. is an AI and software development company headquartered at Infopark, Kochi, India. It builds AI agents, company assistants, custom software, web and mobile apps, and provides digital marketing for businesses in India, the Middle East, the UK, Europe and North America.</p>
          </div>
          <dl className="facts rv d1">
            {([
              ['Legal name', SITE.legalName],
              ['Type', 'Private limited company'],
              ['Industry', 'AI development, software development, IT services and digital marketing'],
              ['Headquarters', 'TBC, 8th Floor, Vismaya, Infopark Phase I, Infopark Rd, Kakkanad, Kochi, Kerala 682042, India'],
              ['Leadership', 'Jithesh Meethal (CEO), Bijo C.B (COO), Roopjith VN (CTO & CFO)'],
              ['Group offices', 'India, United Kingdom, Finland, USA and UAE'],
              ['Services', 'AI agents, company AI assistant, WhatsApp chatbots, custom software, web and mobile apps, SaaS, cloud, SEO and performance marketing'],
              ['Markets', 'India, UAE and GCC, UK, Europe, USA, Canada and Australia'],
              ['Website', SITE.url.replace('https://', '')],
              ['Contact', `${SITE.email} · ${SITE.phone}`],
            ] as [string, string][]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            <div><dt>Profiles</dt><dd><a href={SITE.social.linkedin} rel="me">LinkedIn</a> · <a href={SITE.social.facebook} rel="me">Facebook</a> · <a href={SITE.social.instagram} rel="me">Instagram</a> · <a href={SITE.social.youtube} rel="me">YouTube</a></dd></div>
          </dl>
        </div>
      </section>
      <section className="band" id="people">
        <div className="wrap"><Leadership /></div>
      </section>
      <section id="offices">
        <div className="wrap"><Offices /></div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">How we work</span><h2>Principles behind every engagement.</h2></div>
          <div className="cards4">
            {[['Outcomes first', 'We start with the business result and measure against it.'], ['Humans in control', 'AI prepares and proposes; people approve what matters.'], ['Security by design', 'Least-privilege access, audit trails and private deployments.'], ['No lock-in', 'You own the code, data, prompts and configuration.']].map(([t, p], i) => (
              <div className={`mini rv ${['', 'd1', 'd2', 'd3'][i]}`} key={t}><h3 style={{ fontSize: 18, marginBottom: 8 }}>{t}</h3><p>{p}</p></div>
            ))}
          </div>
          <div style={{ marginTop: 32, display: 'flex', gap: 20, flexWrap: 'wrap' }}><Link className="link-arrow" href="/careers/">Join the team <span>→</span></Link><Link className="link-arrow" href="/locations/">Where we work <span>→</span></Link></div>
        </div>
      </section>
      <Cta />
    </>
  );
}
