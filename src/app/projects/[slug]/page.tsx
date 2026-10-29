import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCaseStudy, getProjectBySlug, getProjects, getSkills } from '@/lib/content';
import { CaseStudyLayout } from '@/components/projects/CaseStudyLayout';

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return { title: project.title, description: project.summary, alternates: { canonical: `/projects/${slug}` }, openGraph: { title: project.title, description: project.summary, url: `/projects/${slug}`, type: 'article', images: [{ url: '/images/og.svg', width: 1200, height: 630, alt: `${project.title} — concept case study` }] } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const CaseStudy = await getCaseStudy(slug);
  if (!CaseStudy) notFound();
  const projects = getProjects();
  const index = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;
  return <main id="main-content"><CaseStudyLayout project={project} skills={getSkills()} nextProject={nextProject}><CaseStudy /></CaseStudyLayout></main>;
}
