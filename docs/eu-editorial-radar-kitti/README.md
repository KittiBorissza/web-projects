# EU Radar · Editorial workspace

[Live preview](https://kittiborissza.github.io/web-projects/eu-editorial-radar-kitti/) · [Project directory](../../)

I designed a workflow for turning a policy development into a publishing decision. Start with the briefing, follow a story to its source and compare it with the proposed calendar and visual treatment.

[Editorial workspace](index.html) · [Visual inventory](gallery.json) · [Reel](reel.mp4)

## Editing guide

The briefing, sources, stories and calendar are embedded in the HTML. The gallery also has a JSON file. When replacing an image, check both references. Treat dates and editorial judgements as a snapshot.

## Local review

Run this from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Local preview](http://127.0.0.1:8000/eu-editorial-radar-kitti/) · [index.html](index.html)

Open one source, follow its story into the calendar, then test the poster and video on a narrow screen.

---

Designed and built by [Kitti Borissza](https://kitti.borissza.com/)


## Mini case study

- **Starting point:** Policy monitoring produces more information than an editorial team can publish.
- **What I built:** A review workspace connecting source briefings, story choices, a calendar and creative examples.
- **Design rationale:** The workflow makes the editorial reasoning visible instead of presenting a calendar of unexplained content ideas.
