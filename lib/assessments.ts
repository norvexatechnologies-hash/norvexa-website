/** Hiring assessments shown on /careers/ and /careers/assessment/. Keep minutes and levels in step with public/api/assess-<role>.php. */
export type Level = 'intern' | 'fresher' | 'experienced' | 'executive';

export const LEVELS: Record<Level, { title: string; desc: string }> = {
  intern: { title: 'Internship', desc: 'Students and career-switchers' },
  fresher: { title: 'Fresher', desc: '0–1 year of experience' },
  experienced: { title: 'Experienced', desc: '1+ years in the field' },
  executive: { title: 'Executive', desc: '1+ years, hands-on with AI' },
};

export interface AssessRole { slug: string; title: string; team: string; blurb: string; levels: { id: Level; mins: number }[] }

export const ASSESS_ROLES: AssessRole[] = [
  { slug: 'digital-marketing', title: 'Digital Marketing', team: 'Marketing', blurb: 'AI tools, marketing automation and full-funnel performance marketing.',
    levels: [{ id: 'intern', mins: 30 }, { id: 'fresher', mins: 35 }, { id: 'experienced', mins: 45 }] },
  { slug: 'performance-marketing', title: 'Performance Marketing', team: 'Marketing', blurb: 'Google & Meta ads, tracking, campaign maths and scaling with AI.',
    levels: [{ id: 'intern', mins: 35 }, { id: 'experienced', mins: 50 }] },
  { slug: 'seo', title: 'SEO', team: 'Marketing', blurb: 'Technical SEO, keywords and content, local SEO and AI search visibility.',
    levels: [{ id: 'intern', mins: 35 }, { id: 'experienced', mins: 50 }] },
  { slug: 'ai-video-editor', title: 'AI Video Editor', team: 'Creative', blurb: 'Short-form editing, storytelling, sound and colour, and AI video tools.',
    levels: [{ id: 'intern', mins: 45 }, { id: 'experienced', mins: 60 }] },
  { slug: 'graphic-designer', title: 'Graphic Designer', team: 'Creative', blurb: 'Layout, typography, colour, print and digital specs, and AI design tools.',
    levels: [{ id: 'intern', mins: 45 }, { id: 'experienced', mins: 60 }] },
  { slug: 'ai-development', title: 'AI Development', team: 'Engineering', blurb: 'Python/TypeScript, LLM APIs, RAG, agents, evaluation and production basics.',
    levels: [{ id: 'intern', mins: 45 }, { id: 'experienced', mins: 60 }] },
  { slug: 'ai-marketing-executive', title: 'AI Marketing Executive', team: 'Marketing', blurb: 'AI content engines, marketing automation, AI agents and campaign results.',
    levels: [{ id: 'executive', mins: 50 }] },
];

export const assessHref = (role: string, level: Level) => `/careers/assessment/?role=${role}&level=${level}`;
