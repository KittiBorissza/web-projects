# Invity Growth Desk

[Live preview](https://kittiborissza.github.io/web-projects/invity-growth-desk-kitti/) · [Project directory](../../)

I built this independent application concept to connect an acquisition forecast to the experiments that could change it. Start with one assumption, vary it and see which channel deserves a closer look.

[Research](growth-research.js) · [Presentation](presentation.js) · [Related campaign](https://kittiborissza.github.io/the-patient-funnel/)

## Editing guide

The overview, model and evidence views share one entry point. Check [alignment.js](alignment.js) when updating the relationship between the proposal and the brief. Forecasts are illustrative. Invity has not endorsed this project.

## Local review

Run this from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Local preview](http://127.0.0.1:8000/invity-growth-desk-kitti/) · [index.html](index.html)

Change one model input, open the supporting evidence and check that the explanation still fits the displayed figures.

---

Designed and built by [Kitti Borissza](https://kitti.borissza.com/)


## Mini case study

- **Starting point:** An acquisition plan is hard to evaluate when channel assumptions and proposed experiments are disconnected.
- **What I built:** An independent workspace connecting research, an adjustable forecast and experiment planning.
- **Design rationale:** Reviewers can identify what could change the forecast; it is a proposal, not measured campaign performance.
