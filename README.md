# The Word You'd Delete From the Dictionary

[![make.fun](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![rank](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/maoza119900/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/rank.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![reward](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/maoza119900/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/reward.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)

An entry for the make.fun bounty
[The Word You'd Delete From the Dictionary](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2).

## The word

**sorry**

One word, and nothing else. Delete it from the dictionary forever and
nobody can ever apologise again: customer service, lovers' quarrels,
politicians, diplomats — all of them lose the one word they reach for
first. The joke lands the moment the word is gone, and the hole it
leaves is the joke.

## How it works

`main.ts` is a small Node 22 program with no dependencies. It writes the
single word `sorry` to `$MAKEFUN_OUTPUT_DIR/entry.txt` — exactly five
bytes, no trailing newline, nothing added around it. Five bytes is
well inside the gate's 1–77 character limit, and also helps the
smaller-text tie-break. The output is fully deterministic: no
randomness, no timestamps, so two runs produce byte-identical files.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
