// Le Mode Co boxes. There is no store server, so nothing on the site takes a payment:
// visitors ask about a box by email.
export const PACKAGES = [
  {
    name: 'Essentials Box',
    price: 79,
    features: ['3 curated outfits', 'Exclusive accessories', 'Free returns & exchanges', 'Personal stylist access'],
    bestFor: 'Minimalist wardrobe lovers',
  },
  {
    name: 'Luxury Box',
    price: 149,
    features: ['6 premium outfits', 'Designer brands', 'Priority shipping', 'VIP styling support'],
    bestFor: 'Luxury lifestyle enthusiasts',
    isPopular: true,
  },
  {
    name: 'Bespoke Box',
    price: 299,
    features: ['Fully tailored wardrobe', 'Exclusive collaborations', 'Personal fashion consultant', 'Priority events access'],
    bestFor: 'Fashion-forward elites',
  },
];

export const boxHref = (name) => `/le-mode-co-subscribe?box=${encodeURIComponent(name)}`;
