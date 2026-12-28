// Le Mode Co boxes. There is no store server, so nothing on the site takes a payment:
// visitors ask about a box by email.
// Prices ($79, $149, $299) and what each box includes are left out until the owner confirms them.
export const PACKAGES = [
  { name: 'Essentials Box', bestFor: 'Minimalist wardrobe lovers' },
  { name: 'Luxury Box', bestFor: 'Luxury lifestyle enthusiasts' },
  { name: 'Bespoke Box', bestFor: 'Fashion-forward elites' },
];

export const boxHref = (name) => `/le-mode-co-subscribe?box=${encodeURIComponent(name)}`;
