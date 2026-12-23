import { SITE_URL } from '../lib/seo';
import { INSIGHTS, INSIGHTS_PATH } from './baltar-engineering/insights/posts';
import { POSTS } from './toronto-media-inc/blog/posts';

// Public pages. Articles are added automatically from their posts files.
const PAGES = [
  '',
  '/baltar-engineering',
  '/baltar-engineering/expertise',
  '/baltar-engineering/insights',
  '/baltar-engineering/projects',
  '/baltar-engineering/services',
  '/baltar-international',
  '/contact-us',
  '/cookies',
  '/frontend-web-design',
  '/frontend-web-design-contact-us',
  '/frontend-web-design/about',
  '/frontend-web-design/client-portal',
  '/frontend-web-design/faq',
  '/frontend-web-design/portfolio',
  '/frontend-web-design/pricing',
  '/frontend-web-design/services',
  '/le-mode-co',
  '/le-mode-co-contact-us',
  '/le-mode-co-subscribe',
  '/privacy-policy',
  '/savour-and-sip',
  '/savour-and-sip/about',
  '/savour-and-sip/events',
  '/savour-and-sip/menu',
  '/savour-and-sip/menu/winter',
  '/savour-and-sip/services',
  '/terms-of-service',
  '/toronto-media-inc',
  '/toronto-media-inc/ai-ready',
  '/toronto-media-inc/blog',
  '/toronto-media-inc/partners',
  '/toronto-media-inc/past-work',
  '/toronto-media-inc/services',
  '/transac',
  '/vr',
];

export default function sitemap() {
  return [
    ...PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...INSIGHTS.map((post) => ({
      url: `${SITE_URL}${INSIGHTS_PATH}/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
    })),
    ...POSTS.map((post) => ({
      url: `${SITE_URL}/toronto-media-inc/blog/${post.slug}`,
      lastModified: new Date(`${post.date} UTC`),
    })),
  ];
}
