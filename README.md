# wallet-yelp-review

[![make.fun · u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/fynix39/wallet-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/fynix39/wallet-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

Entry for the make.fun bounty
[Your Wallet's One-Line Yelp Review of Your Spending](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd):
a worn-out wallet rates its owner in one line of at most 199 characters.

`main.ts` (Node stdlib only, deterministic, no network) writes the review to
`/output/entry.txt`, validates the 1–199 code-point gate, and reads the file
back byte-exact, failing loudly on any mismatch.

Run: `node main.ts` (Node 22.18+).
