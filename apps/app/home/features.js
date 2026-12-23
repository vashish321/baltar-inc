/*
 * What the homepage shows. To feature something new, change an entry here and
 * add its pictures to public/home (see components/Site/Picture.js for names).
 *
 * PANELS fill the width of the screen, in this order.
 * TILES sit two to a row underneath.
 */
export const PANELS = [
  {
    id: 'winter-menu',
    brand: 'Savour & Sip',
    title: 'The winter menu.',
    text: 'Slow-roasted ribs, honey garlic roots, and sorrel with ginger for your next event.',
    links: [['See the menu', '/savour-and-sip/menu/winter'], ['Plan an event', '/contact-us']],
    image: '/home/winter',
    alt: 'Two glasses of red sorrel with ice, orange and cinnamon, set among cranberries and pine.',
    tone: 'light',
    background: '#efece8',
  },
  {
    id: 'engineering',
    brand: 'Baltar Consulting',
    title: 'One tank. Five jobs.',
    text: 'Follow a wastewater plant through detailed design, and see what comes next.',
    links: [['Read the update', '/baltar-engineering/insights/sbr-detailed-design'], ['Engineering', '/baltar-engineering']],
    image: '/home/sbr',
    alt: 'Cutaway of a concrete treatment tank with clear water above a settled brown layer, and a floating decanter on the surface.',
    tone: 'dark',
    background: '#000',
  },
  {
    id: 'web-design',
    brand: 'Toronto Media',
    title: 'Type the size. See the piece.',
    text: 'How measurements become a 3D model customers can look at before anything is built.',
    links: [['Read the story', '/toronto-media-inc/blog/measurements-to-3d-model'], ['Web design', '/toronto-media-inc']],
    image: '/home/cabinet',
    alt: 'A wall unit that is a blue line drawing on the left and finished oak on the right.',
    tone: 'light',
    background: '#ececed',
  },
];

export const TILES = [
  {
    id: 'workloop',
    title: 'Workloop',
    text: 'AI automation that finishes the job.',
    links: [['Visit Workloop', 'https://www.workloop.ca']],
    image: '/home/loop',
    tone: 'dark',
  },
  {
    id: 'truecost',
    title: 'TrueCost Index',
    text: 'See what people actually paid.',
    links: [['Check a price', 'https://truecostindex.baltar.ca']],
    image: '/home/bars',
    tone: 'light',
  },
  {
    id: 'transac',
    title: 'Transac',
    text: 'Digital receipts and loyalty in one place.',
    links: [['See Transac', '/transac']],
    image: '/home/receipt',
    tone: 'dark',
  },
  {
    id: 'vr',
    title: 'VR',
    text: 'Eyewear with architectural lines.',
    links: [['See the frames', '/vr']],
    image: '/home/glasses',
    tone: 'light',
  },
];
