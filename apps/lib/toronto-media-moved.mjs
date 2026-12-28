// Toronto Media is part of Workloop. Each old address has a page with the same content there.
// Publish the Workloop pages before this file, or visitors land on "not found".
// On a Vercel preview they go to the matching Workloop preview instead, so the move can be reviewed before either is live.
const WORKLOOP = process.env.VERCEL_ENV === 'preview' || process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview'
  ? 'https://workloop-git-toronto-media-move-vashish-ramoutars-projects.vercel.app'
  : 'https://www.workloop.ca';
export const WEB_DESIGN = `${WORKLOOP}/services/web-design`;
export const PAST_WORK = `${WORKLOOP}/web-design/past-work`;

export const MOVED = [
  ['/toronto-media-inc', WEB_DESIGN],
  ['/toronto-media-inc/services', WEB_DESIGN],
  ['/toronto-media-inc/ai-ready', `${WORKLOOP}/web-design/ai-ready`],
  ['/toronto-media-inc/past-work', PAST_WORK],
  ['/toronto-media-inc/partners', `${WORKLOOP}/web-design/partners`],
  ['/toronto-media-inc/blog', `${WORKLOOP}/blog`],
  // Not listed: blog/measurements-to-3d-model. Its working demo has no copy on Workloop, so it stays here.
  ...[
    'best-web-design-toronto-small-business-2025',
    'ai-seo-gta-businesses-2025',
    'web-design-retail-toronto-ecommerce-guide',
    'toronto-healthcare-website-design-guide',
    'gta-tourism-digital-marketing-strategy',
    'website-cost-toronto-small-business-what-to-expect',
  ].map((slug) => [`/toronto-media-inc/blog/${slug}`, `${WORKLOOP}/blog/${slug}`]),
];
