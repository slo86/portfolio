import {
  generateProjectMetadata,
  generateProjectStaticParams,
  ProjectPage,
} from '@/components/pages/ProjectPage';
import { getRouteLocale } from '@/lib/route-locale';

export const dynamicParams = true;
export const generateStaticParams = generateProjectStaticParams;

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata(props: Props) {
  return generateProjectMetadata(await getRouteLocale(props.params), props);
}

export default async function LocalizedProjectPage(props: Props) {
  return <ProjectPage {...props} locale={await getRouteLocale(props.params)} />;
}
