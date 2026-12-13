/** Exact rational numbers using bigint, for answer checking. */
export type Rational = { n: bigint; d: bigint };

function gcd(a: bigint, b: bigint): bigint {
  if (a < 0n) a = -a;
  if (b < 0n) b = -b;
  while (b) [a, b] = [b, a % b];
  return a;
}

export function rat(n: bigint | number, d: bigint | number = 1n): Rational {
  let nn = BigInt(n);
  let dd = BigInt(d);
  if (dd === 0n) throw new Error("zero denominator");
  if (dd < 0n) {
    nn = -nn;
    dd = -dd;
  }
  const g = gcd(nn, dd) || 1n;
  return { n: nn / g, d: dd / g };
}

export const add = (a: Rational, b: Rational) => rat(a.n * b.d + b.n * a.d, a.d * b.d);
export const sub = (a: Rational, b: Rational) => rat(a.n * b.d - b.n * a.d, a.d * b.d);
export const mul = (a: Rational, b: Rational) => rat(a.n * b.n, a.d * b.d);
export const div = (a: Rational, b: Rational) => rat(a.n * b.d, a.d * b.n);
export const eq = (a: Rational, b: Rational) => a.n === b.n && a.d === b.d;
export const toNumber = (a: Rational) => Number(a.n) / Number(a.d);

const DECIMAL = /^(\d+)?(?:\.(\d+))?$/;

function parseUnsignedDecimal(s: string): Rational | null {
  const m = DECIMAL.exec(s);
  if (!m || (m[1] === undefined && m[2] === undefined)) return null;
  const whole = m[1] ?? "0";
  const frac = m[2] ?? "";
  return rat(BigInt(whole + frac), 10n ** BigInt(frac.length));
}

/**
 * Parse a student-style answer: integers, decimals, fractions, and mixed numbers.
 * Accepts "-", the raised minus "⁻" and the math minus "−"; ignores commas in numbers
 * and a leading "$" or trailing "%" is NOT accepted (answers are pure numbers).
 * Examples: "7", "-2.5", ".5", "3/4", "-3/4", "1 3/4", "-1 3/4", "1,200".
 */
export function parseRational(raw: string): Rational | null {
  let s = raw.trim().replace(/[⁻−–]/g, "-").replace(/\s+/g, " ");
  if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, "");
  if (s === "") return null;
  let sign = 1n;
  if (s.startsWith("-")) {
    sign = -1n;
    s = s.slice(1).trim();
  }
  if (s.includes("-")) return null;

  let value: Rational | null;
  const mixed = /^(\d+) (\d+)\/(\d+)$/.exec(s);
  if (mixed) {
    const [, w, n, d] = mixed;
    if (BigInt(d!) === 0n) return null;
    value = add(rat(BigInt(w!)), rat(BigInt(n!), BigInt(d!)));
  } else if (s.includes("/")) {
    const parts = s.split("/");
    if (parts.length !== 2) return null;
    const num = parseUnsignedDecimal(parts[0]!);
    const den = parseUnsignedDecimal(parts[1]!);
    if (!num || !den || den.n === 0n) return null;
    value = div(num, den);
  } else {
    value = parseUnsignedDecimal(s);
  }
  return value ? rat(sign * value.n, value.d) : null;
}

/** Format for display: integer, or "a/b", with a regular minus sign. */
export function formatRational(r: Rational): string {
  return r.d === 1n ? `${r.n}` : `${r.n}/${r.d}`;
}
