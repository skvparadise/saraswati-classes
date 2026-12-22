import type { RouteMeta, RoutePath } from '../types/campus';

const SITE_SUFFIX = 'Saraswati Classes – Smart Digital Campus';

export const ROUTES: readonly RouteMeta[] = [
  {
    path: '/',
    label: 'Home',
    pageTitle: `${SITE_SUFFIX} | Belaganj, Gaya, Bihar`,
    description:
      'Higher secondary Class 11th and 12th Arts and Science coaching across Belaganj (Main Branch), Khizersarai, and Chakand in Gaya, Bihar.',
  },
  {
    path: '/about',
    label: 'About Us',
    pageTitle: `About Us | ${SITE_SUFFIX}`,
    description:
      'Learn about the vision, mission, and smart digital teaching approach of Saraswati Classes across Gaya, Bihar.',
  },
  {
    path: '/courses',
    label: 'Courses',
    pageTitle: `Courses & Streams | ${SITE_SUFFIX}`,
    description:
      'Explore Class 11th and Class 12th programs across Arts and Science streams.',
  },
  {
    path: '/class-11',
    label: 'Class 11th',
    pageTitle: `Class 11th Foundation | ${SITE_SUFFIX}`,
    description:
      'Class 11th academic foundation in Arts and Science streams with smart digital classroom support.',
  },
  {
    path: '/class-12',
    label: 'Class 12th',
    pageTitle: `Class 12th Board Program | ${SITE_SUFFIX}`,
    description:
      'Structured Class 12th board preparation for Arts and Science students.',
  },
  {
    path: '/arts',
    label: 'Arts',
    pageTitle: `Arts Stream | ${SITE_SUFFIX}`,
    description:
      'Class 11th and 12th Arts & Humanities stream curriculum overview and study methodology.',
  },
  {
    path: '/science',
    label: 'Science',
    pageTitle: `Science Stream | ${SITE_SUFFIX}`,
    description:
      'Class 11th and 12th Science stream overview covering Physics, Chemistry, Mathematics, and Biology.',
  },
  {
    path: '/faculty',
    label: 'Faculty',
    pageTitle: `Faculty | ${SITE_SUFFIX}`,
    description:
      'Department structure and sample faculty placeholders pending official verification.',
  },
  {
    path: '/branches',
    label: 'Branches',
    pageTitle: `Branches | ${SITE_SUFFIX}`,
    description:
      'Campus network information for Belaganj (Main Branch), Khizersarai, and Chakand.',
  },
  {
    path: '/results',
    label: 'Results',
    pageTitle: `Results & Achievements | ${SITE_SUFFIX}`,
    description:
      'Transparent results framework awaiting verified academic outcomes.',
  },
  {
    path: '/gallery',
    label: 'Gallery',
    pageTitle: `Campus Gallery | ${SITE_SUFFIX}`,
    description:
      'Representative smart campus, classroom, laboratory, and reading room gallery preview.',
  },
  {
    path: '/admission',
    label: 'Admission',
    pageTitle: `Admission Enquiry | ${SITE_SUFFIX}`,
    description:
      'Submit a frontend admission enquiry for Class 11th or Class 12th Arts and Science batches.',
  },
  {
    path: '/contact',
    label: 'Contact',
    pageTitle: `Contact Us | ${SITE_SUFFIX}`,
    description:
      'Reach branch enquiry desks at Belaganj, Khizersarai, and Chakand.',
  },
] as const;

const VALID_ROUTE_SET = new Set<string>(ROUTES.map((route) => route.path));

export function normalizeRoutePath(pathname: string): RoutePath {
  const cleaned = pathname.trim().replace(/\/+$/, '') || '/';
  if (VALID_ROUTE_SET.has(cleaned)) {
    return cleaned as RoutePath;
  }
  return '/';
}

export function getRouteMeta(path: RoutePath): RouteMeta {
  return ROUTES.find((route) => route.path === path) ?? ROUTES[0];
}

export function isRouteInGroup(current: RoutePath, paths: readonly RoutePath[]): boolean {
  return paths.includes(current);
}
