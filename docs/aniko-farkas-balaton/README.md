# Farkas Anikó · Balatonalmádi

[Élő előnézet](https://kittiborissza.github.io/web-projects/aniko-farkas-balaton/) · [Összes projekt](../../)

Anikó stúdiója és konyhája két különböző okból vonzza a látogatókat. A két útvonalat egy közös bemutatkozás és kapcsolatfelvétel köti össze, magyarul és angolul.

[Stúdió](studio.html) · [Konyha](konyha.html) · [Étrendből vacsora](etrendbol-vacsora.html) · [Kapcsolat](kapcsolat.html)

## Szerkesztés

A szövegek a szolgáltatások HTML-fájljaiban találhatók. Mindkét nyelvi változatot együtt szerkeszd. A [site.js](site.js) és a [style.css](style.css) több oldalt érint.

## Helyi ellenőrzés

A repó gyökeréből indítsd a kiszolgálót.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Helyi előnézet](http://127.0.0.1:8000/aniko-farkas-balaton/) · [index.html](index.html)

Válts nyelvet a Stúdió oldalon, nyisd meg a Konyhát, majd ellenőrizd az elérhetőségeket mobilon.

---

Webdesign és megvalósítás [Kitti Borissza](https://kitti.borissza.com/)


## Rövid esettanulmány

- **Kiindulás:** A korábbi honlap lecserélésekor Anikó eltérő igényekre válaszoló szolgáltatásait kellett egy márkába rendezni.
- **Megoldás:** Kétnyelvű oldal külön Stúdió és Konyha útvonallal, privát séf-, masszázs- és arcápolási ajánlatokkal.
- **Miért így?** Az érdeklődő azonnal megtalálja a saját igényét, miközben a személyes, holisztikus megközelítés összeköti a szolgáltatásokat.
