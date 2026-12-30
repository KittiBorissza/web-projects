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

## Karbantartás és élesítési kapu (2026-12-30)

- A képek valós képaránya rögzített; új képnél add meg a `width` és `height` attribútumot is, a CSS marad reszponzív. A meglévő képeket és szövegeket nem cseréljük le.
- Az eseménylista kézi szerkesztésű, a lejárt eseményeket a `lap.js` helyi idő szerint elrejti. Új program csak az eredeti programnaptár vagy a szervező megerősítése alapján kerüljön be.
- A foglalási rendszer külső: ellenőrizd a linket, de teszteléskor ne adj le foglalást.
- A keresőbeállítások (`noindex`, magyar/angol `hreflang`) maradnak az előnézeten. Élesítéskor, külön jóváhagyással, ellenőrizd a végleges domaineket, canonical URL-eket, két nyelv kölcsönös `hreflang`-jét, sitemapet, LocalBusiness/Event strukturált adatokat, domain- és tartalmi jogosultságokat.
- Élesítéskor külön PostHog projekt és hozzájárulás szerinti mérés: `booking_link_click`, `contact_click`, `directions_click`; ne küldj e-mail-címet, telefonszámot, űrlapadatot vagy teljes cél-URL-t. A külső foglalás lezárása külön integráció nélkül nem mérhető. Az előnézetben nincs aktív mérés.
- Minden változás után futtasd: `python3 docs/napalatti-ter/check_preview.py docs/napalatti-ter /web-projects/napalatti-ter/`. A képek, belső linkek és noindex forrásellenőrzése nem helyettesíti a mobil/desktop és külső szolgáltatások ellenőrzését.
