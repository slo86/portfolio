import type { Metadata } from 'next';
import {
  generateProjectMetadata,
  generateProjectStaticParams,
  ProjectPage,
} from '@/components/pages/ProjectPage';

export const dynamicParams = true;
export const generateStaticParams = generateProjectStaticParams;

type Props = { params: Promise<{ slug: string }> };

export function generateMetadata(props: Props): Promise<Metadata> {
  return generateProjectMetadata('en', props);
}

export default function EnglishProjectPage(props: Props) {
  return <ProjectPage {...props} locale="en" />;
}
