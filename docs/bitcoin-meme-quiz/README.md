# Bitcoin Meme Check · 100 questions

[Live preview](https://kittiborissza.github.io/web-projects/bitcoin-meme-quiz/) · [Project directory](../../)

A trip through Bitcoin community history, from the original HODL post to laser eyes. The full edition gives each reference room for a question and an explanation.

[Short challenge](https://kittiborissza.github.io/web-projects/bitcoin-meme-21/) · [Companion source](../bitcoin-meme-21/)

## Editing guide

The HTML contains the questions, sources, scoring and presentation. To change an answer, review the explanation and its source together. Update the short edition separately if the correction applies there too.

## Local review

Run this from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Local preview](http://127.0.0.1:8000/bitcoin-meme-quiz/) · [index.html](index.html)

Try a correct and an incorrect answer, then check progress and restart behaviour. The score is for entertainment.

---

Designed and built by [Kitti Borissza](https://kitti.borissza.com/)


## Mini case study

- **Starting point:** Bitcoin community references are easy to repeat but their origins and context can be lost.
- **What I built:** A 100-question quiz with answers, explanations and source references, plus a separate short edition.
- **Design rationale:** The interactive format lets people test themselves and discover context at their own pace; scores are for entertainment, not expertise certification.
