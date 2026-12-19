# Napalatti Közösségi Tér

[Élő előnézet](https://kittiborissza.github.io/web-projects/napalatti-ter/) · [Összes projekt](../../)

Egy szervezőnek látnia kell, hogyan fér el a csoportja, mennyibe kerül a terem és hol foglalhat. A fotókat, a berendezési rajzokat és az árakat ebben a sorrendben lehet bejárni.

[A tér](a-ter/) · [Terembérlés](teremberles/) · [Szervezőknek](szervezoknek/) · [English](en/)

## Rövid esettanulmány

- **Kiindulás:** A közösségi tér hangulata önmagában nem válaszolja meg egy workshop-szervező gyakorlati kérdéseit: hányan férnek el, hogyan rendezhető be, és mennyi a bérlés.
- **Megoldás:** A meglévő arculatra és helyszínfotókra épülő, kétnyelvű, szervezőközpontú előnézetet készítettem, fotóbejárással, berendezési ábrákkal, kapacitásokkal, árakkal és közvetlen foglalási linkkel. A külső foglalási rendszerhez nem nyúltam.
- **Miért így?** A látogató még a kapcsolatfelvétel előtt el tudja képzelni a saját eseményét a térben.

## Szerkesztés

A magyar oldalak mellé az [en](en/) könyvtárban tartoznak az angol változatok. A közös megjelenést a [lap.css](lap.css), az interakciókat a [lap.js](lap.js) kezeli. A foglalás külső rendszerbe vezet.

## Helyi ellenőrzés

A repó gyökeréből indítsd a kiszolgálót.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Helyi előnézet](http://127.0.0.1:8000/napalatti-ter/) · [index.html](index.html)

Ellenőrizd a nyelvváltót egy belső oldalról, a fotóbejárást és a foglalási linket. A bemutató a keresőkből kizárt, a link birtokában megnyitható.

---

Webdesign és megvalósítás [Kitti Borissza](https://kitti.borissza.com/)
