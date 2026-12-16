# ibeusan20.github.io

Statična osobna stranica za GitHub Pages. Projekt namjerno nema build korak ni lokalne ovisnosti: izmjena datoteke i push na glavnu granu dovoljni su za objavu.

## Struktura

- `index.html` je struktura stranice, SEO metadata, Bootstrap uključivanje i HTML forma.
- `site.config.js` sadrži uredive linkove, putanje ikona, localStorage ključeve i ostale postavke.
- `site.content.js` sadrži sve višejezične tekstove i kartice tehnologija.
- `site.icons.js` sadrži registry putanja SVG ikona za akcijske linkove.
- `script.js` sadrži renderiranje i interakcije stranice.
- `site.analytics.js` učitava GoatCounter prema postavci analitike.
- `site.privacy.js` upravlja postavkom analitike, opt-out pristupom i postavkama privatnosti.
- `site.storage.js` sadrži siguran pristup localStorageu.
- `styles.css` sadrži dizajn, responsive pravila i zajedničke stilove za glavnu i recovery stranicu.
- `assets/icons/` sadrži SVG ikone tehnologija koje se koriste u karticama.

Skripte se učitavaju ovim redom: `site.config.js` i `site.content.js` daju podatke, `site.icons.js`, `site.storage.js`, `site.analytics.js` i `site.privacy.js` daju pomoćne servise, a `script.js` povezuje sve s DOM-om. Novi modul treba imati jednu odgovornost i mali javni API; ne dodavati novu globalnu logiku u `script.js` ako pripada postojećem modulu.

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
- Ako mijenjaš inline theme bootstrap ili JSON-LD u `index.html`, ažuriraj odgovarajući SHA-256 hash u meta CSP-u.
- Ne uvoditi npm/build alat bez jasne potrebe. Ako se uvede, dokumentirati instalaciju i provjeru ovdje.
- Ne spremati tajne, recovery fraze ni osobne podatke u javne datoteke.
- Ne učitavati opcionalnu analitiku prije privole i ne dodavati paralelno automatsko i ručno praćenje istog događaja.
- Ne slati vrijednosti obrazaca, identifikatore posjetitelja ni URL query/hash podatke u analitiku. Poštivati Do Not Track.
- Očuvati vidljiv fokus, skip link, semantičke gumbe i povezanost labela/ARIA atributa s postojećim elementima.
- GoatCounter je zadano uključen uz opt-out pristup. Poštovati korisničko isključivanje analitike i Do Not Track.
- Uključena postavka analitike vrijedi 180 dana, dok isključena postavka ostaje spremljena do promjene ili brisanja lokalnih podataka preglednika. Isključivanje uklanja analitičku skriptu i ponovno učitava stranicu ako je postavka uspješno spremljena.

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
node --check site.privacy.js
node --check script.js
```

Bootstrap se učitava preko jsDelivr CDN-a, pa za razvoj nije potrebna instalacija paketa.
Analitika je ograničena na produkcijske domene iz `site.config.js`, pa lokalna provjera ne ulazi u statistiku.
Privola vrijedi 180 dana. Povlačenje uklanja analitičke skripte i ponovno učitava stranicu kako prethodno učitani runtime ne bi ostao aktivan.
