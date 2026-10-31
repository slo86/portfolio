import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getCaseStudy,
  getProjectBySlug,
  getProjects,
  getSkills,
} from '@/lib/content';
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
  const primaryCover = project.cover[0];
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${slug}`,
      type: 'article',
      images: [
        {
          url: primaryCover.src,
          width: primaryCover.width,
          height: primaryCover.height,
          alt: primaryCover.alt,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const CaseStudy = await getCaseStudy(slug);
  if (!CaseStudy) notFound();
  return (
    <main id="main-content" tabIndex={-1}>
      <CaseStudyLayout project={project} skills={getSkills()}>
        <CaseStudy />
      </CaseStudyLayout>
    </main>
  );
}
