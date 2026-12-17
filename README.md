# JSON Cleanup Sprint: One Program, Perfect Output

![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)
![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/ASEP9929/makefun-json-cleanup-01/rank.svg)
![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/ASEP9929/makefun-json-cleanup-01/reward.svg)

Entry for the make.fun bounty [JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` writes one text to `/output/entry.txt`: the source code of a
Node.js 22 program (standard library only) that reads a JSON array of
records from stdin, keeps the first record for each `id`, sorts the
survivors by ascending numeric `id` (negatives and large safe integers
handled numerically), and writes the resulting JSON array to stdout with
every field preserved.

Run it with Node 22.18 or later:

```sh
node main.ts
```
