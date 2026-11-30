import { type NextRequest, NextResponse } from 'next/server';
import { caseStudySlugs } from '@/content/case-studies/registry';

const projectSlugs = new Set<string>(caseStudySlugs);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  let slug: string;
  try {
    slug = decodeURIComponent(pathname.slice(pathname.lastIndexOf('/') + 1));
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  // Set the status before the project route renders the localized 404 HTML.
  return NextResponse.next({ status: projectSlugs.has(slug) ? 200 : 404 });
}

export const config = {
  matcher: ['/projects/:slug', '/en/projects/:slug'],
};
