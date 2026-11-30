import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content/i18n';
import { getCaseStudy, getProjectBySlug, getProjects } from '@/lib/content';
import { CaseStudyLayout } from '@/components/projects/CaseStudyLayout';
import {
  getLanguageAlternates,
  localizePath,
  type Locale,
} from '@/lib/locales';
import { createSiteMetadata } from '@/lib/metadata';
import { NotFoundPage } from './NotFoundPage';

export function generateProjectStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateProjectMetadata(
  locale: Locale,
  { params }: Props,
): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug, locale);
  if (!project) {
    return {
      title: getDictionary(locale).notFound.title,
      robots: { index: false },
      alternates: null,
    };
  }
  const primaryCover = project.cover[0];
  const canonical = localizePath(locale, `/projects/${slug}`);
  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical,
      languages: getLanguageAlternates(`/projects/${slug}`),
    },
    openGraph: {
      ...createSiteMetadata(locale).openGraph,
      title: project.title,
      description: project.summary,
      url: canonical,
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

export async function ProjectPage({
  params,
  locale,
}: Props & { locale: Locale }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug, locale);
  if (!project) return <NotFoundPage locale={locale} />;
  const CaseStudy = await getCaseStudy(slug, locale);
  if (!CaseStudy) notFound();
  const dictionary = getDictionary(locale);

  return (
    <main id="main-content" tabIndex={-1}>
      <CaseStudyLayout
        project={project}
        locale={locale}
        messages={dictionary.caseStudy}
      >
        <CaseStudy />
      </CaseStudyLayout>
    </main>
  );
}
