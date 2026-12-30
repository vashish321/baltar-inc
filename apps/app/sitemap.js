import { SITE_URL } from '../lib/seo';
import { MOVED } from '../lib/toronto-media-moved.mjs';
import { INSIGHTS, INSIGHTS_PATH } from './baltar-engineering/insights/posts';
import { POSTS } from './toronto-media-inc/blog/posts';

// Public pages. Articles are added automatically from their posts files.
const PAGES = [
  '',
  '/baltar-engineering',
  '/baltar-engineering/building-reports',
  '/baltar-engineering/cottage-water',
  '/baltar-engineering/expertise',
  '/baltar-engineering/insights',
  '/baltar-engineering/plant-records',
  '/baltar-engineering/projects',
  '/baltar-engineering/services',
  '/baltar-international',
  '/contact-us',
  '/cookies',
  '/privacy-policy',
  '/savour-and-sip',
  '/savour-and-sip/events',
  '/savour-and-sip/menu',
  '/terms-of-service',
  '/transac',
  '/transac/about',
  '/transac/early-access',
  '/transac/help',
  '/transac/how-it-works',
  '/transac/security',
  '/transac/shoppers',
  '/transac/shops',
  '/vr',
];

export default function sitemap() {
  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...INSIGHTS.map((post) => ({
      url: `${SITE_URL}${INSIGHTS_PATH}/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
    })),
    ...POSTS.filter((post) => !MOVED.some(([from]) => from === `/toronto-media-inc/blog/${post.slug}`)).map((post) => ({
      url: `${SITE_URL}/toronto-media-inc/blog/${post.slug}`,
      lastModified: new Date(`${post.updated ?? post.date} UTC`),
    })),
  ];
}
