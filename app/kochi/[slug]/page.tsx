import { notFound } from 'next/navigation';
import { KOCHI_PAGES } from '@/lib/growth';
import { pageMeta } from '@/lib/seo';
import { OfferingPage } from '@/components/OfferingPage';

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => KOCHI_PAGES.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: P) {
  const { slug: _k } = await params;
  const o = KOCHI_PAGES.find((s) => s.slug === _k)!;
  return pageMeta({ title: o.metaTitle, description: o.metaDescription, path: `/kochi/${o.slug}/` });
}
export default async function Page({ params }: P) {
  const { slug: _k } = await params;
  const o = KOCHI_PAGES.find((s) => s.slug === _k);
  if (!o) notFound();
  return <OfferingPage o={o} parent={{ name: 'Kochi', path: '/kochi/' }} />;
}
