import { pageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Assessment } from '@/components/Assessment';

// Private hiring link: shared with candidates directly, kept out of search and the sitemap.
// Pre-select with ?role=seo&level=intern (roles and levels: lib/assessments.ts); old ?track= links still open Digital Marketing.
// Tag the source with &ref=naukri, linkedin…
export const metadata = pageMeta({
  title: 'Skills Assessment: Careers at Norvexa',
  description: 'Online skills assessment for marketing, SEO, design, video and AI development roles at Norvexa Technologies, Kochi.',
  path: '/careers/assessment/',
  noindex: true,
});

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Careers · Assessment" title="Show us how you work."
        lead="We hire on skills: people who get results with AI tools and real craft. This timed assessment shows us how you think and work, and every submission is reviewed by our hiring team."
        crumbs={[{ name: 'Careers', path: '/careers/' }, { name: 'Assessment', path: '/careers/assessment/' }]} cta={false} />
      <section>
        <div className="wrap as-wrap">
          <Assessment />
        </div>
      </section>
    </>
  );
}
