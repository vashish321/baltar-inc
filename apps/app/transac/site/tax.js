// Sales tax by province, from the Canada Revenue Agency's rate table (checked December 2026).
export const PROVINCES = [
  ['Alberta', [['GST', 5]]],
  ['British Columbia', [['GST', 5], ['PST', 7]]],
  ['Manitoba', [['GST', 5], ['RST', 7]]],
  ['New Brunswick', [['HST', 15]]],
  ['Newfoundland and Labrador', [['HST', 15]]],
  ['Nova Scotia', [['HST', 14]]],
  ['Ontario', [['HST', 13]]],
  ['Prince Edward Island', [['HST', 15]]],
  ['Quebec', [['GST', 5], ['QST', 9.975]]],
  ['Saskatchewan', [['GST', 5], ['PST', 6]]],
];

/* Amounts are in cents. Each tax is worked out on the subtotal and rounded to the cent. */
export function ringUp(prices, province) {
  const subtotal = prices.reduce((a, b) => a + b, 0);
  const taxes = PROVINCES.find(([name]) => name === province)[1].map(([name, rate]) => ({ name, rate, amount: Math.round((subtotal * rate) / 100) }));
  return { subtotal, taxes, total: taxes.reduce((sum, t) => sum + t.amount, subtotal) };
}
