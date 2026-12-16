const LETTERS = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** Random, not a counter: nobody can list the links by counting. Bytes past the last full round are thrown away. */
export function newCode(size = 7): string {
  const limit = 256 - (256 % LETTERS.length);
  let out = '';
  while (out.length < size) for (const b of crypto.getRandomValues(new Uint8Array(size))) if (b < limit && out.length < size) out += LETTERS[b % LETTERS.length];
  return out;
}
