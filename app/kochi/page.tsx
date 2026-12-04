import Link from 'next/link';
import { KOCHI_PAGES, MARKETING_SERVICES, WHATSAPP_CHATBOT } from '@/lib/growth';
import { pageMeta } from '@/lib/seo';
import { PageHero } from '@/components/PageHero';
import { Cta } from '@/components/Cta';

export const metadata = pageMeta({
  title: 'IT Company in Kochi: Software, Apps, AI & Marketing',
  description: 'Norvexa Technologies is an IT company at Infopark, Kakkanad, Kochi. Software development, mobile apps, websites, AI and digital marketing for businesses in Kerala.',
  path: '/kochi/',
});

export default function Page() {
  const more = [...MARKETING_SERVICES.map((m) => ({ href: `/services/${m.slug}/`, title: m.title, short: m.short })), { href: `/ai-solutions/${WHATSAPP_CHATBOT.slug}/`, title: WHATSAPP_CHATBOT.title, short: WHATSAPP_CHATBOT.short }];
  return (
    <>
      <PageHero eyebrow="Kochi, Kerala" title="Your technology partner at Infopark, Kochi." lead="Norvexa Technologies builds software, mobile apps, websites and AI, and runs digital marketing, for businesses in Kochi and across Kerala." crumbs={[{ name: 'Kochi', path: '/kochi/' }]} />
      <section>
        <div className="wrap">
          <div className="sec-head rv"><span className="eyebrow">In Kochi</span><h2>What we do for Kerala businesses</h2></div>
          <div className="related">
            {KOCHI_PAGES.map((k) => <Link key={k.slug} href={`/kochi/${k.slug}/`} className="rel rv"><small>Kochi</small><h3>{k.title}</h3><p>{k.short}</p></Link>)}
            {more.map((m) => <Link key={m.href} href={m.href} className="rel rv"><small>Service</small><h3>{m.title}</h3><p>{m.short}</p></Link>)}
          </div>
        </div>
        <Cta title="Meet us at Infopark." />
      </section>
    </>
  );
}
