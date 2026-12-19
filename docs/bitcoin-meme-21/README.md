# Bitcoin Meme Quiz · 21 questions

[Live preview](https://kittiborissza.github.io/web-projects/bitcoin-meme-21/) · [Project directory](../../)

I turned a longer collection of Bitcoin jokes and references into a short challenge. Each round draws 21 questions from the 100-question pool.

[Full collection](https://kittiborissza.github.io/web-projects/bitcoin-meme-quiz/) · [Companion source](../bitcoin-meme-quiz/)

## Editing guide

The question pool, answer logic and interface live in one HTML file. When you change a question, check the answer options, explanation and source together. The two editions have separate copies of the content.

## Local review

Run this from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Local preview](http://127.0.0.1:8000/bitcoin-meme-21/) · [index.html](index.html)

Complete 21 questions, check the score and start a fresh round.

---

Designed and built by [Kitti Borissza](https://kitti.borissza.com/)


## Mini case study

- **Starting point:** A 100-question quiz is a substantial time commitment for casual players.
- **What I built:** A replayable 21-question challenge with a fresh draw from the pool.
- **Design rationale:** Short rounds make it easier to start, complete and replay without removing the full edition.
