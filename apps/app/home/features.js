/*
 * What the homepage shows. To feature something new, change an entry here and
 * add its pictures to public/home (see components/Site/Picture.js for names).
 *
 * PANELS fill the screen, in this order. Every picture sits on the same page
 * colour (--ground in components/Site/Site.module.css), so one panel runs into the next.
 * TILES sit two to a row underneath.
 */
export const PANELS = [
  {
    id: 'menus',
    brand: 'Savour & Sip',
    title: 'The art of the shared table.',
    text: 'Event catering and bar service in Toronto and the GTA.',
    links: [['Visit Savour & Sip', '/savour-and-sip'], ['Plan an event', '/savour-and-sip#plan']],
    image: '/home/table',
    photo: true, // a photograph with its own edges, so it gets rounded corners
    alt: 'Bread, tomatoes and herbs on a wooden board beside a glass of whisky, under string lights.',
  },
  {
    id: 'engineering',
    brand: 'Baltar Consulting',
    title: 'One tank. Five jobs.',
    text: 'Follow a wastewater plant through detailed design, and see what comes next.',
    links: [['Read the update', '/baltar-engineering/insights/sbr-detailed-design'], ['Engineering', '/baltar-engineering']],
    live: 'tank', // a moving drawing in place of a picture, see components/Tank
  },
  {
    id: 'web-design',
    brand: 'Toronto Media',
    title: 'Type the size. See the piece.',
    text: 'How measurements become a 3D model customers can look at before anything is built.',
    links: [['Read the story', '/toronto-media-inc/blog/measurements-to-3d-model'], ['Web design', '/toronto-media-inc']],
    image: '/home/cabinet',
    alt: 'A wall unit that is a blue line drawing on the left and finished oak on the right.',
  },
];

export const TILES = [
  {
    id: 'workloop',
    title: 'Workloop',
    text: 'AI automation that finishes the job.',
    links: [['Visit Workloop', 'https://www.workloop.ca']],
    image: '/home/loop',
  },
  {
    id: 'transac',
    title: 'Transac',
    text: 'Digital receipts. No paper.',
    links: [['See Transac', '/transac']],
    image: '/home/receipts',
  },
];
