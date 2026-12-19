# Csernok Gyula · Fotográfia

[Élő előnézet](https://kittiborissza.github.io/web-projects/gyula-portfolio-kb26/) · [Összes projekt](../../)

Gyula képei három sorozatban jelennek meg. A természetfotók, színpadi munkák és esküvők között közvetlenül a képekről lehet elindulni. A megjelenések a fotóktól az eredeti publikációkig vezetnek.

[Galériák](index.html) · [Képek és megjelenési linkek](gallery.js) · [Tipográfia és elrendezés](style.css)

## Szerkesztés

Új képhez add hozzá a megfelelő fájlnevet és a kapcsolódó publikáció címét a galéria adataihoz. A fájlnév kis- és nagybetűi számítanak.

## Helyi ellenőrzés

A repó gyökeréből indítsd a kiszolgálót.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Helyi előnézet](http://127.0.0.1:8000/gyula-portfolio-kb26/) · [index.html](index.html)

Nyisd meg mindhárom sorozatot, lapozz előre és vissza, majd ellenőrizz egy külső megjelenést.

---

Webdesign és megvalósítás [Kitti Borissza](https://kitti.borissza.com/)


## Rövid esettanulmány

- **Kiindulás:** A különböző fotós műfajokat úgy kell bemutatni, hogy maga a kép maradjon a főszereplő.
- **Megoldás:** Három képközpontú sorozat, közvetlen galériabejárás és az eredeti publikációkra mutató linkek.
- **Miért így?** A természetfotók, színpadi munkák és esküvők külön fedezhetők fel, a visszafogott felület pedig a fotókra irányítja a figyelmet.
