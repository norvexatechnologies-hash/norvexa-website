import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { CareersTabs } from '@/components/CareersTabs';
import { ASSESS_ROLES, LEVELS, assessHref } from '@/lib/assessments';
import { SITE } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Careers at Norvexa: AI, Engineering, Marketing & Design Jobs',
  description: 'Careers at Norvexa in Kochi: AI development, digital and performance marketing, SEO, AI video editing, graphic design and engineering roles. Apply through our online skills assessments.',
  path: '/careers/',
});

// Email applications (engineering, product, growth).
const ROLES = [
  ['AI Engineer (LLM applications)', 'Engineering', 'Full-time · Hybrid'],
  ['Senior Full-Stack Developer (Next.js / Node.js)', 'Engineering', 'Full-time · Hybrid'],
  ['Mobile Developer (React Native / Flutter)', 'Engineering', 'Full-time · Hybrid'],
  ['Product Designer (UI/UX)', 'Design', 'Full-time · Hybrid'],
  ['Business Development Manager (International)', 'Growth', 'Full-time · Hybrid'],
];

export default function Page() {
  const roles = (
    <div style={{ display: 'grid', gap: 12 }}>
      {ROLES.map(([t, team, type]) => (
        <div className="job" key={t}>
          <div><h3>{t}</h3><div className="tags"><span className="tag">{team}</span><span className="tag">{type}</span></div></div>
          <a className="btn btn-ghost" href={`mailto:${SITE.email}?subject=${encodeURIComponent('Application: ' + t)}`}>Apply</a>
        </div>
      ))}
      {ASSESS_ROLES.map((r) => (
        <div className="job" key={r.slug}>
          <div><h3>{r.title}</h3><div className="tags"><span className="tag">{r.team}</span>{r.levels.map((l) => <span className="tag" key={l.id}>{LEVELS[l.id].title}</span>)}<span className="tag">Apply via assessment</span></div></div>
          <a className="btn btn-ghost" href="#assessments">Take assessment</a>
        </div>
      ))}
    </div>
  );

  const assessments = (
    <div>
      <p className="cr-lead">For these roles we hire on skills, not CVs. Pick your role and level and take a timed online assessment: quick questions, practical tasks (AI tools allowed) and your tool stack. Our hiring team reviews every submission and contacts shortlisted candidates within 5 working days.</p>
      <div className="cr-grid">
        {ASSESS_ROLES.map((r) => (
          <div className="cr-card" key={r.slug}>
            <span className="tag">{r.team}</span>
            <h3>{r.title}</h3>
            <p>{r.blurb}</p>
            <div className="cr-levels">
              {r.levels.map((l) => (
                <Link key={l.id} href={assessHref(r.slug, l.id)} className="cr-level">
                  <b>{r.slug === 'ai-marketing-executive' ? 'Start assessment' : LEVELS[l.id].title}</b><small>{l.mins} min</small><span className="arr">→</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="cr-note">One attempt per email for each role. Have your LinkedIn and portfolio links ready; design and video roles include a short practical task where you share a link to your work.</p>
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Careers" title="Build what's next with Norvexa." lead="Work on AI agents, platforms and products for clients across the USA, UK, UAE and Europe, with a team that values craft, ownership and learning." crumbs={[{ name: 'Careers', path: '/careers/' }]} cta={false} />
      <section>
        <div className="wrap">
          <div className="cards4" style={{ marginBottom: 56 }}>
            {[['Real impact', 'Ship work that changes how clients operate.'], ['Modern stack', 'LLMs, Next.js, cloud-native tooling.'], ['Global clients', 'Collaborate across six international markets.'], ['Grow fast', 'Mentorship, certifications and conference budget.']].map(([t, p]) => (
              <div className="mini" key={t}><h2 style={{ fontSize: 18, marginBottom: 8 }}>{t}</h2><p>{p}</p></div>
            ))}
          </div>
          <CareersTabs roles={roles} assessments={assessments} />
          <p style={{ marginTop: 28, color: 'var(--muted)' }}>Don&apos;t see the right role? Send your CV to <b>{SITE.email}</b> or <Link href="/contact/" style={{ color: 'var(--blue)', fontWeight: 600 }}>get in touch</Link>.</p>
        </div>
      </section>
    </>
  );
}
