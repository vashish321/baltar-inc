import ontarioWaterEa2027 from './ontario-environmental-assessment-water-projects-2027';
import sbrDetailedDesign from './sbr-detailed-design';

// Newest first. To add an article, create its file in this folder and list it here.
// The index page, article page and sitemap pick it up from this list.
export const INSIGHTS = [sbrDetailedDesign, ontarioWaterEa2027];

export const INSIGHTS_PATH = '/baltar-engineering/insights';

export function getInsight(slug) {
  return INSIGHTS.find((post) => post.slug === slug);
}

export function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
