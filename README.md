# ibeusan20.github.io

Statična osobna stranica za GitHub Pages. Projekt namjerno nema build korak ni lokalne ovisnosti: izmjena datoteke i push na glavnu granu dovoljni su za objavu.

## Struktura

- `index.html` je struktura stranice, SEO metadata, Bootstrap uključivanje i HTML forma.
- `site.config.js` sadrži uredive linkove, putanje ikona, localStorage ključeve i parametre animacije.
- `site.content.js` sadrži sve višejezične tekstove i kartice tehnologija.
- `site.icons.js` sadrži registry putanja SVG ikona za akcijske linkove.
- `script.js` sadrži renderiranje i interakcije stranice.
- `site.animation.js` sadrži izolirani canvas kontroler: čestice, resize, pointer/touch i visibility lifecycle.
- `site.analytics.js` sadrži analitiku i praćenje angažmana.
- `site.storage.js` sadrži siguran pristup localStorageu.
- `styles.css` sadrži dizajn, responsive pravila i zajedničke stilove za glavnu i recovery stranicu.
- `assets/icons/` sadrži SVG ikone tehnologija koje se koriste u karticama.

Skripte se učitavaju ovim redom: `site.config.js` i `site.content.js` daju podatke, `site.icons.js`, `site.storage.js`, `site.analytics.js` i `site.animation.js` daju pomoćne servise, a `script.js` povezuje sve s DOM-om. Novi modul treba imati jednu odgovornost i mali javni API; ne dodavati novu globalnu logiku u `script.js` ako pripada postojećem modulu.

## Uređivanje sadržaja

1. **Linkovi:** dodaj ili ukloni objekt u `socialLinks` u `site.config.js`. Vanjski link treba imati `url`, `label` i `icon`; akcije stranice koriste `action`.
2. **Prijevodi i kartice:** promijeni odgovarajuće polje u `translations.hr` i `translations.en` u `site.content.js`. Kod dodavanja nove kartice ažuriraj oba jezika.
3. **Ikone:** dodaj SVG u `assets/icons/`, zatim putanju u odgovarajući registry (`technologyIconFiles` ili `site.icons.js`). Za tehnologiju ga navedi i u `icons` kartice.
4. **Izgled:** mijenjaj CSS varijable na vrhu `styles.css` prije dodavanja novih pojedinačnih vrijednosti.
5. **SEO i dijeljenje:** promjene naslova ili opisa uskladi u `index.html`, `og-image.svg`, `robots.txt` i `sitemap.xml` gdje je relevantno.

## Pravila za održavanje

- Za svaku vidljivu poruku dodaj hrvatsku i englesku verziju.
- Sadržaj iz konfiguracije renderiraj kao tekst; HTML koristi samo za namjerno definirane, lokalne predloške poput naslova hero sekcije.
- `index.html` ima mali inline theme bootstrap prije učitavanja konfiguracijskih skripti kako bi se izbjegao flash pogrešne teme. Njegov ključ mora ostati usklađen s `site.config.js`.
- Ne uvoditi npm/build alat bez jasne potrebe. Ako se uvede, dokumentirati instalaciju i provjeru ovdje.
- Ne spremati tajne, recovery fraze ni osobne podatke u javne datoteke.
- Nakon promjene provjeri početnu stranicu u oba jezika, obje teme, smanjenu animaciju i kontakt formu na desktopu i mobitelu.

## Lokalna provjera

Zbog relativnih putanja otvoriti projekt kroz lokalni HTTP server, primjerice:

```bash
python3 -m http.server 8000
```

Zatim otvoriti `http://localhost:8000/`. Za brzu provjeru sintakse, ako je Node.js instaliran, pokrenuti:

```bash
node --check site.config.js
node --check site.content.js
node --check site.icons.js
node --check site.storage.js
node --check site.analytics.js
node --check site.animation.js
node --check script.js
```

Bootstrap se učitava preko jsDelivr CDN-a, pa za razvoj nije potrebna instalacija paketa.
