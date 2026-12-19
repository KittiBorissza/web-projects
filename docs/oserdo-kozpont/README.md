# Őserdő Központ · statikus változat

[Élő előnézet](https://kittiborissza.github.io/web-projects/oserdo-kozpont/) · [Összes projekt](../../)

Az erdei helyszín bemutatója háromféle látogatónak készült. Van, aki programra érkezik, van, aki a kalákához csatlakozna, mások saját eseményhez keresnek helyet.

[Önálló, továbbfejlesztett projekt](https://github.com/KittiBorissza/oserdo-kozpont) · [Annak élő oldala](https://kittiborissza.github.io/oserdo-kozpont/)

## Szerkesztés

Ez egy önálló HTML-pillanatkép. A [style.css](style.css) a helyszínfotókra az [images](images/) könyvtárból hivatkozik. A külön React-projekt változásai itt nem jelennek meg automatikusan.

## Helyi ellenőrzés

A repó gyökeréből indítsd a kiszolgálót.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

[Helyi előnézet](http://127.0.0.1:8000/oserdo-kozpont/) · [index.html](index.html)

Kiküldés előtt ellenőrizd az események dátumait, a térképet és a levelezőt megnyitó hivatkozásokat.

---

Webdesign és megvalósítás [Kitti Borissza](https://kitti.borissza.com/)
