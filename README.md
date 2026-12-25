# byte-golf-reverse

[![make.fun · u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/atu098/byte-golf-reverse/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/atu098/byte-golf-reverse/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)

Byte golf in Node 22: reverse every line of the input, line order kept.

`main.ts` reads the single file in `$MAKEFUN_INPUT_DIR` (fallback
`/input`) and writes the matching `.out` file in `$MAKEFUN_OUTPUT_DIR`
(fallback `/output`). Lines split on LF only, so CR, U+2028, U+FEFF,
spaces and control characters are ordinary characters that move with
their line. The program works on the raw UTF-8 bytes and never decodes
them: scanning a line backwards, it skips continuation bytes to find
each code point's first byte, then copies that byte group whole. So
characters past U+FFFF stay intact while combining marks, joiners and
flag letters simply change places, with no normalization, and a byte
order mark or NUL is copied like any other character.

Boundaries: an empty input writes an empty output file; a trailing LF
does not start an extra line; a last line without LF still gets one in
the output; empty lines stay empty. The code is written out in ordinary
JavaScript rather than squeezed, because this bounty ranks by
compressed size, where predictable code counts for less.
