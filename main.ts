// Fastest Bulk IBAN Checksum Validator
// Reads one candidate IBAN per line from stdin and writes
// "<CC> VALID" / "<CC> INVALID" (or "XX INVALID" when there are
// fewer than 2 leading ASCII letters) per line to stdout.

import { readFileSync } from "node:fs";

function isUpperLetter(code: number): boolean {
  return code >= 65 && code <= 90; // A-Z
}

function isDigit(code: number): boolean {
  return code >= 48 && code <= 57; // 0-9
}

// ISO 13616 mod-97 check without BigInt: walk the rearranged IBAN
// (first 4 chars moved to the end), expanding letters to two digits
// (A=10 .. Z=35), keeping only the running remainder.
function mod97IsOne(s: string): boolean {
  const n: number = s.length;
  let rem: number = 0;
  // Rearranged order: chars 4..end, then chars 0..3.
  for (let pass: number = 0; pass < 2; pass++) {
    const from: number = pass === 0 ? 4 : 0;
    const to: number = pass === 0 ? n : 4;
    for (let i: number = from; i < to; i++) {
      const code: number = s.charCodeAt(i);
      if (code >= 48 && code <= 57) {
        rem = (rem * 10 + (code - 48)) % 97;
      } else {
        // Letter: two decimal digits, value 10..35.
        rem = (rem * 100 + (code - 55)) % 97;
      }
    }
  }
  return rem === 1;
}

function verdict(rawLine: string): string {
  // Strip spaces and uppercase first.
  const s: string = rawLine.replace(/ /g, "").toUpperCase();

  // Country code: first two chars if both are ASCII letters.
  if (
    s.length < 2 ||
    !isUpperLetter(s.charCodeAt(0)) ||
    !isUpperLetter(s.charCodeAt(1))
  ) {
    return "XX INVALID";
  }
  const cc: string = s.slice(0, 2);

  // Length 15..34 and /^[A-Z]{2}\d{2}[A-Z0-9]+$/
  const n: number = s.length;
  if (n < 15 || n > 34) return cc + " INVALID";
  if (!isDigit(s.charCodeAt(2)) || !isDigit(s.charCodeAt(3))) {
    return cc + " INVALID";
  }
  for (let i: number = 4; i < n; i++) {
    const code: number = s.charCodeAt(i);
    if (!isDigit(code) && !isUpperLetter(code)) return cc + " INVALID";
  }

  return cc + (mod97IsOne(s) ? " VALID" : " INVALID");
}

const input: string = readFileSync(0, "utf8");
if (input.length > 0) {
  const lines: string[] = input.split("\n");
  // A trailing newline terminates the last line; it is not an extra
  // empty candidate.
  if (lines[lines.length - 1] === "") lines.pop();
  const out: string[] = new Array<string>(lines.length);
  for (let i: number = 0; i < lines.length; i++) {
    let line: string = lines[i];
    if (line.endsWith("\r")) line = line.slice(0, -1);
    out[i] = verdict(line);
  }
  process.stdout.write(out.join("\n") + "\n");
}
