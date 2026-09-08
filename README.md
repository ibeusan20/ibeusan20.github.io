# ibeusan20.github.io

Statična osobna stranica za GitHub Pages. Projekt namjerno nema build korak ni lokalne ovisnosti: izmjena datoteke i push na glavnu granu dovoljni su za objavu.

## Struktura

- `index.html` je struktura stranice, SEO metadata, Bootstrap uključivanje i HTML forma.
- `site.config.js` sadrži uredive linkove, putanje ikona, localStorage ključeve i parametre animacije.
- `script.js` sadrži prijevode, renderiranje i interakcije stranice.
- `site.animation.js` sadrži izolirani canvas kontroler: čestice, resize, pointer/touch i visibility lifecycle.
- `site.analytics.js` sadrži analitiku i praćenje angažmana.
- `site.storage.js` sadrži siguran pristup localStorageu.
- `styles.css` sadrži dizajn, responsive pravila i zajedničke stilove za glavnu i recovery stranicu.
- `assets/icons/` sadrži SVG ikone tehnologija koje se koriste u karticama.
- `recovery/index.html` je izolirana pomoćna stranica i nije dio javnog sadržaja početne stranice.

## Uređivanje sadržaja

1. **Linkovi:** dodaj ili ukloni objekt u `socialLinks` u `site.config.js`. Vanjski link treba imati `url`, `label` i `icon`; akcije stranice koriste `action`.
2. **Prijevodi i kartice:** promijeni odgovarajuće polje u `translations.hr` i `translations.en` u `script.js`. Kod dodavanja nove kartice ažuriraj oba jezika.
3. **Ikona tehnologije:** dodaj SVG u `assets/icons/`, zatim njegovo ime i putanju u `technologyIconFiles` te ga navedi u `icons` kartice.
4. **Izgled:** mijenjaj CSS varijable na vrhu `styles.css` prije dodavanja novih pojedinačnih vrijednosti.
5. **SEO i dijeljenje:** promjene naslova ili opisa uskladi u `index.html`, `og-image.svg`, `robots.txt` i `sitemap.xml` gdje je relevantno.

## Pravila za održavanje

- Za svaku vidljivu poruku dodaj hrvatsku i englesku verziju.
- Sadržaj iz konfiguracije renderiraj kao tekst; HTML koristi samo za namjerno definirane predloške poput naslova hero sekcije.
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
node --check script.js
```

Bootstrap se učitava preko jsDelivr CDN-a, pa za razvoj nije potrebna instalacija paketa.
