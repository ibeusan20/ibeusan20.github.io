# ibeusan20.github.io

Statična osobna stranica za GitHub Pages.

## Struktura

- `index.html` koristi Bootstrap 5 komponente i utility klase za layout, modal i formu.
- `styles.css` sadrži samo vizualni identitet stranice: boje, glass efekt, gradijente i nekoliko responsive prilagodbi.
- `script.js` sadrži tekstove na hrvatskom i engleskom, popis linkova i tehnologija, teme, lokalni sat, dijeljenje i pozadinsku animaciju.

## Brze izmjene

Novi link dodaje se u polje `socialLinks` na početku datoteke `script.js`. Tekstovi i kartice tehnologija mijenjaju se u objektu `translations`, a glavne boje u CSS varijablama na početku datoteke `styles.css`.

Bootstrap se učitava preko jsDelivr CDN-a, pa projekt ne treba build alat niti instalaciju paketa.
