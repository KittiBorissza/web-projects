# Női úton · Gergely-Papfalvy Bori Janka

[Élő előnézet](https://kittiborissza.github.io/web-projects/noi-uton-bori/) · [Összes projekt](../../)

Az első beszélgetés előtt sokan azt szeretnék tudni, hogyan zajlik egy találkozó, mennyibe kerül, és mi történik, ha inkább online beszélgetnének. Ezeket a kérdéseket tettem a navigáció alapjává.

[Sétálós mentálhigiéné](setalos-mentalhigiene/) · [Díjak](beszelgetesek-es-arak/) · [Kapcsolat](kapcsolat/)

## Szerkesztés

A nyitóoldal megjelenését a [home.css](home.css), a belső oldalakét a [style.css](style.css) kezeli. Díjváltozáskor nézd át a főoldali összefoglalót és a részletes árlistát is.

## Helyi ellenőrzés

A repó gyökeréből indítsd a kiszolgálót.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Helyi előnézet](http://127.0.0.1:8000/noi-uton-bori/) · [index.html](index.html)

A fiatal nőknek és az édesanyáknak szóló ágról is juss el a kapcsolatfelvételig.

---

Webdesign és megvalósítás [Kitti Borissza](https://kitti.borissza.com/)


## Rövid esettanulmány

- **Kiindulás:** Fiatal nőknek és édesanyáknak már az első találkozó előtt fontos lehet a biztonság, a találkozás menete és az árak tisztázása.
- **Megoldás:** Két célcsoport szerinti útvonal, sétálós és online lehetőség, árak, ingyenes első beszélgetés és visszafogott, meleg tónusú vizuális világ.
- **Miért így?** A nyugodt megjelenés és az egyértelmű információ a jelentkezés körüli bizonytalanság csökkentését szolgálja.
