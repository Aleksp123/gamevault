# GameVault – pravila projekta

Šolski projekt: frontend spletne aplikacije GameVault (katalog iger z ocenami) v Reactu z Vite. Baze ni – uporabljamo testne podatke v `src/data`. Ta pravila veljajo za vse faze projekta.

## Splošno

- Koda naj bo preprosta in berljiva – avtor jo mora znati zagovarjati.
- Brez dodatnih knjižnic razen `react-router`. Brez TypeScripta, brez Tailwinda.
- Ne delaj ničesar, kar ni zahtevano v trenutni fazi.

## Poimenovanje in struktura

- Imena komponent, map in spremenljivk so v slovenščini.
- Komponente imajo veliko začetnico (npr. `KarticaIgre`).
- Vsaka komponenta je v svoji datoteki.
- Mape v `src`: `components` (ponovno uporabne komponente), `pages` (strani), `layouts` (postavitve), `data` (testni podatki), `assets` (slike).

## CSS

- Navaden CSS.
- Barve, pisave in razmiki samo prek CSS spremenljivk (definirane v `src/index.css`).
- Mobile-first: osnovni stili za mobilne naprave, večji zasloni prek `@media (min-width: ...)`.
- Gumbi in povezave imajo `:hover` in `:focus-visible` stanja s `transition`.

## Dostopnost

- Semantični HTML (`header`, `nav`, `main`, `footer`, `article`, `button` …).
- Vse slike imajo `alt`.
- Vsa vnosna polja imajo `label`.
- Vse mora biti uporabno s tipkovnico.

## Preverjanje

Po vsaki spremembi morata oba ukaza delovati brez napak in opozoril:

```bash
npm run lint
npm run build
```
