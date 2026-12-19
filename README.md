# Web projects · Kitti Borissza

I build websites for people who need visitors to do something specific, from booking a room to exploring a photographer’s work. I also prototype campaigns and tools so teams can try an idea before committing to it.

[Portfolio](https://kitti.borissza.com/) · [Case studies](https://kitti.borissza.com/work/) · [How I work with AI](https://kitti.borissza.com/ai/)

## Project directory

| Project | Live preview | Files and editing guide |
| --- | --- | --- |
| Női úton · Gergely-Papfalvy Bori Janka | [Open](https://kittiborissza.github.io/web-projects/noi-uton-bori/) | [noi-uton-bori](docs/noi-uton-bori/) |
| Napalatti Közösségi Tér | [Open](https://kittiborissza.github.io/web-projects/napalatti-ter/) | [napalatti-ter](docs/napalatti-ter/) |
| Farkas Anikó · Balatonalmádi | [Open](https://kittiborissza.github.io/web-projects/aniko-farkas-balaton/) | [aniko-farkas-balaton](docs/aniko-farkas-balaton/) |
| Csernok Gyula · Fotográfia | [Open](https://kittiborissza.github.io/web-projects/gyula-portfolio-kb26/) | [gyula-portfolio-kb26](docs/gyula-portfolio-kb26/) |
| Őserdő Központ · statikus változat | [Open](https://kittiborissza.github.io/web-projects/oserdo-kozpont/) | [oserdo-kozpont](docs/oserdo-kozpont/) |
| Invity Growth Desk | [Open](https://kittiborissza.github.io/web-projects/invity-growth-desk-kitti/) | [invity-growth-desk-kitti](docs/invity-growth-desk-kitti/) |
| EU Radar · Editorial workspace | [Open](https://kittiborissza.github.io/web-projects/eu-editorial-radar-kitti/) | [eu-editorial-radar-kitti](docs/eu-editorial-radar-kitti/) |
| TokenizeThis 2027 · Sponsorship proposal | [Open](https://kittiborissza.github.io/web-projects/kitti-tokenizethis-2027/) | [kitti-tokenizethis-2027](docs/kitti-tokenizethis-2027/) |
| Bitcoin Meme Quiz · 21 questions | [Open](https://kittiborissza.github.io/web-projects/bitcoin-meme-21/) | [bitcoin-meme-21](docs/bitcoin-meme-21/) |
| Bitcoin Meme Check · 100 questions | [Open](https://kittiborissza.github.io/web-projects/bitcoin-meme-quiz/) | [bitcoin-meme-quiz](docs/bitcoin-meme-quiz/) |

## Run and maintain

GitHub Pages publishes the [docs](docs/) directory on `main`. Each folder has its own entry point, assets and README. The root landing page stays minimal so each recipient can use a direct project link.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the Napalatti preview](http://127.0.0.1:8000/napalatti-ter/) or substitute another folder name. Keep links relative to the project folder. Before publishing, open a nested page directly, check its images and follow the main call to action on mobile.

## Publication and rights

Everything committed here is public, including assets for previews that ask search engines to skip indexing. Keep drafts and private data elsewhere. Photography, logos and editorial work remain with their respective rights holders.


## Mini case study

- **Starting point:** Each client and concept has a different audience and desired visitor action.
- **What I built:** Separate deployable websites and prototypes with project-specific designs, editing guides and direct preview links.
- **Design rationale:** A shared hosting and maintenance model does not require a shared visual template.
