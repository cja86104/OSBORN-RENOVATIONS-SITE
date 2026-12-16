/** Characters that cannot be misread when spoken or written down: no 0, O, 1, I or L. */
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const LENGTH = 6;

/**
 * A request's reference, such as OR-7K3F9Q, shown to the visitor and in John's email.
 * `random` returns a number in [0, 1); the server passes a cryptographic source.
 * The database refuses a repeated reference, and the server then makes a new one.
 */
export function newReference(random: () => number): string {
  let code = "";
  for (let i = 0; i < LENGTH; i += 1) {
    const index = Math.min(Math.floor(random() * ALPHABET.length), ALPHABET.length - 1);
    code += ALPHABET.charAt(index);
  }
  return `OR-${code}`;
}
