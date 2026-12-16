export const AREAS = ['billing', 'delivery', 'access'] as const;
export type Area = (typeof AREAS)[number];

/** Start of the word → weight. Weight 2: the word alone settles it. */
export const RULES: Record<Area, Record<string, number>> = {
  billing: { charg: 2, refund: 2, invoice: 2, bill: 2, pay: 1, paid: 2, card: 1, price: 1, money: 2, twice: 1 },
  delivery: { deliver: 2, arriv: 2, courier: 2, packag: 2, ship: 2, track: 1, late: 1, address: 1, box: 1 },
  access: { password: 2, login: 2, 'log ': 1, locked: 2, sign: 1, code: 1, account: 1, email: 1 },
};
