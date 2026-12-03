# Hatványgyakorló

Online gyakorlóoldal a hatványozás azonosságaihoz, véletlenszerűen generált feladatokkal.

- azonos alapú hatványok szorzása és osztása
- szorzat és hányados hatványa
- hatvány hatványa
- kitevő típusa választható: egész vagy racionális (törtkitevő, pl. 2/3)
- gyökös alak: törtkitevős hatvány átírása gyökös alakba és vissza
- prímtényezős alak: összetett alapú hatványok (pl. 12³ · 18² : 6⁴), amelyeket az alapok prímtényezős felbontásával lehet egyszerűsíteni; a választ prímhatványok szorzataként kell megadni (2^□ · 3^□ · 5^□)
- vegyes mód (az öt azonossággal), három nehézségi szinttel

Racionális kitevőnél a választ törtként kell beírni (pl. `2/3`, `-5/4`). Az egyenértékű, nem egyszerűsített tört is elfogadott, a program jelzi az egyszerűsített alakot. A levezetés a kitevő kiszámítását is megmutatja, közös nevezővel.

Az oldal egyetlen önálló fájl (`index.html`), build nélkül működik. Az eredmények a böngésző `localStorage`-ában maradnak meg.

## Kipróbálás helyben

Nyisd meg az `index.html` fájlt a böngészőben.

## Ellenőrzés

A feladatgenerátor helyességét számértékes teszt ellenőrzi:

    node tests/verify.js

## Bővítés

A feladatgenerátorok az `index.html` `ENGINE START` és `ENGINE END` jelölése között vannak. Új tételhez egy új generátorfüggvény és egy bejegyzés kell a `TOPICS` listában.
