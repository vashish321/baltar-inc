export const SITE_URL = 'https://www.baltar.ca';

/**
 * Metadata for one page. Every page needs its own call: Next.js passes a parent
 * layout's canonical URL down to child pages that don't set one.
 */
export function pageMeta({ title, description, path, absolute = false, index = true }) {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Baltar Inc', type: 'website' },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
