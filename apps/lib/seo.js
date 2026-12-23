export const SITE_URL = 'https://www.baltar.ca';

// The picture shown when a page is shared. The first matching address wins.
const SHARE = [
  ['/savour-and-sip', 'savour-and-sip'],
  ['/transac', 'transac'],
  ['/toronto-media-inc', 'toronto-media'],
  ['/baltar-engineering', 'baltar-consulting'],
  ['', 'baltar'],
];

const shareImage = (path) => ({ url: `/share/${SHARE.find(([start]) => path.startsWith(start))[1]}.jpg`, width: 1200, height: 630 });

/** Facts about a business, written for search engines. Only use what the page itself says. */
export const facts = (data) => ({ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }) });

/**
 * Metadata for one page. Every page needs its own call: Next.js passes a parent
 * layout's canonical URL down to child pages that don't set one.
 */
export function pageMeta({ title, description, path, absolute = false, index = true }) {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Baltar Inc', type: 'website', images: [shareImage(path)] },
    twitter: { card: 'summary_large_image' },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
