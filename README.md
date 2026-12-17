# Fastest Bulk IBAN Checksum Validator in Node

[![make.fun bounty](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/rieztu/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/rieztu/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

Entry for the make.fun bounty
[Fastest Bulk IBAN Checksum Validator in Node](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9).

`main.ts` is a dependency-free Node program (erasable TypeScript, run
directly with Node's type stripping). It reads one candidate IBAN per
line from stdin and writes `<CC> VALID` or `<CC> INVALID` per line to
stdout — or `XX INVALID` when there are fewer than 2 leading ASCII
letters.

Rules, exactly as specified:

- spaces are stripped and the line is uppercased first;
- an IBAN is valid iff its length is 15–34, it matches
  `/^[A-Z]{2}\d{2}[A-Z0-9]+$/`, and moving the first 4 characters to
  the end and replacing A–Z with 10–35 gives an integer congruent to
  1 mod 97.

The mod-97 check never builds the big integer: it walks the rearranged
string once, folding each digit (or letter, as two digits) into a
running remainder, so validation is O(length) with no allocations
beyond the cleaned line.

## Run

```sh
printf 'GB82 WEST 1234 5698 7654 32\nDE89 3704 0044 0532 0130 01\n12345\n' | node main.ts
```

Output:

```text
GB VALID
DE INVALID
XX INVALID
```

## License

MIT — see [LICENSE](LICENSE).
