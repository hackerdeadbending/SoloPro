import {guides} from './guides.js';
// Canonical public paths are shared by the build and client-side navigation.
export const SITE_ORIGIN = 'https://solopro.vercel.app';

export const publicPages = {
  '/': {
    title: 'SoloPro — Free Freelance Income & Expense Tracker',
    description: 'Free income and expense tracking for freelancers and self-employed professionals. Organize clients, estimate profit and tax reserves, and manage your business.'
  },
  '/features': {
    title: 'Freelancer Business & Finance Tools | SoloPro',
    description: 'Explore SoloPro tools for income and expense tracking, profit, estimated tax reserves, client organization and reports.'
  },
  '/pricing': {
    title: 'Free & Premium Plans | SoloPro',
    description: 'Compare SoloPro Free and Premium, see the monthly USD reference price, client tools, scenario forecasts, CSV export and referral rewards.'
  },
  '/faq': {
    title: 'Frequently Asked Questions | SoloPro',
    description: 'Find answers to common questions about SoloPro, its business tracking features, account access and intended use.'
  },
  '/resources': {
    title: 'Financial Organization Guides for Freelancers | SoloPro',
    description: 'Read practical educational guides on financial organization for freelancers and independent professionals.'
  },
  '/profit-calculator': {
    title: 'Free Freelance Profit Calculator | SoloPro',
    description: 'Calculate freelance profit from your income and business expenses, with an optional planning reserve. Free calculator, no account needed.'
  },
  ...Object.fromEntries(Object.entries(guides).map(([path, guide]) => [path, {title: guide.title, description: guide.description}])),
  '/about': {
    title: 'About SoloPro | Tools for Independent Work',
    description: 'Learn why SoloPro was created and how it helps people who work independently keep their business finances organized.'
  },
  '/contact': {
    title: 'Contact & Product Support | SoloPro',
    description: 'Get in touch with SoloPro about product questions, bugs, feedback or partnership enquiries through the app’s support channel.'
  },
  '/terms': {
    title: 'Terms of Service | SoloPro',
    description: 'SoloPro terms of service.'
  },
  '/privacy': {
    title: 'Privacy Policy | SoloPro',
    description: 'SoloPro privacy policy.'
  },
  '/cookies': {
    title: 'Cookies | SoloPro',
    description: 'Information about cookies on SoloPro.'
  }
};

export function seoForPath(pathname) {
  const path = (pathname || '/').replace(/\/+$/, '').toLowerCase() || '/';
  const page = Object.hasOwn(publicPages, path) ? publicPages[path] : null;
  if (page) return {...page, canonical: SITE_ORIGIN + path, robots: 'index,follow'};
  // Preserve all workspace/deep-link routes while excluding guest and account UI
  // from search. noindex is not a substitute for authentication.
  return {title: 'SoloPro Workspace', description: 'SoloPro business workspace.', canonical: null, robots: 'noindex,follow'};
}
