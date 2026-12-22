// Notices for the retired legacy routes and the 404 page. The old pages are not reproduced here: each
// notice points to the section of the current homepage that now covers the topic, and says nothing
// about the old content. Destinations are homepage section ids (data/homepage.ts), so they are
// plain links that work without JavaScript.

import { person, sectionIds } from './homepage';

export interface CompatLink {
  label: string;
  href: string;
}

export interface CompatPageData {
  /** Root-absolute path of the page. */
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lede: string;
  /** The first link is the primary action. */
  links: CompatLink[];
}

const home = (id: string) => `/#${id}`;
const titled = (label: string) => `${label} | ${person.name}`;
const moved = 'This older page is no longer maintained.';

export const compatPages = {
  about: {
    path: '/about/',
    title: titled('About has moved'),
    description: 'The About section is now part of the portfolio homepage.',
    eyebrow: 'Page moved',
    heading: 'About has moved to the homepage.',
    lede: `${moved} The current About section is on the homepage.`,
    links: [{ label: 'Go to About', href: home(sectionIds.about) }],
  },
  contact: {
    path: '/contact/',
    title: titled('Contact has moved'),
    description: 'Contact details are now part of the portfolio homepage.',
    eyebrow: 'Page moved',
    heading: 'Contact has moved to the homepage.',
    lede: `${moved} Current contact options are in the Contact section of the homepage.`,
    links: [{ label: 'Go to Contact', href: home(sectionIds.contact) }],
  },
  projects: {
    path: '/projects/',
    title: titled('Projects have moved'),
    description: 'The current projects are featured on the portfolio homepage.',
    eyebrow: 'Page moved',
    heading: 'Projects have moved to the homepage.',
    lede: 'This older project library is no longer maintained. The current projects are featured on the homepage.',
    links: [{ label: 'View Projects', href: home(sectionIds.projects) }],
  },
  proof: {
    path: '/proof/',
    title: titled('Page retired'),
    description: 'This older page has been retired. Current work is on the portfolio homepage.',
    eyebrow: 'Page retired',
    heading: 'This older page has been retired.',
    lede: 'It is no longer maintained. Current project work and role experience are on the homepage.',
    links: [
      { label: 'View Projects', href: home(sectionIds.projects) },
      { label: 'View Experience', href: home(sectionIds.experience) },
    ],
  },
  notFound: {
    path: '/404.html',
    title: titled('Page not found'),
    description: 'The page you were looking for could not be found.',
    eyebrow: 'Error 404',
    heading: 'Page not found.',
    lede: 'The link may be broken, or the page may have moved. These pages are a good place to continue.',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Projects', href: home(sectionIds.projects) },
      { label: 'Contact', href: home(sectionIds.contact) },
    ],
  },
} satisfies Record<string, CompatPageData>;

/** Notice for any retired project URL. The old project is not replaced by a different one. */
export function retiredProjectPage(slug: string): CompatPageData {
  return {
    path: `/projects/${slug}/`,
    title: titled('Project no longer featured'),
    description: 'This project is no longer featured in the current portfolio.',
    eyebrow: 'Retired project page',
    heading: 'This project is no longer featured in the current portfolio.',
    lede: 'The projects that are currently featured are on the homepage.',
    links: [{ label: 'View current projects', href: home(sectionIds.projects) }],
  };
}
