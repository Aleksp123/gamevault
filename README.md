# GameVault

GameVault je spletni katalog videoiger z ocenami – nekakšen mini Steam. Uporabniki brskajo po igrah, jih iščejo in filtrirajo po žanru ter si ogledajo podrobnosti posamezne igre. Prijavljeni uporabniki lahko igre tudi dodajajo in urejajo.

Projekt je zaenkrat samo frontend (React). Baze podatkov še ni, zato aplikacija uporablja testne podatke.

## Ciljni uporabniki

- **Igralci**, ki iščejo nove igre in želijo hitro videti, kakšne ocene imajo.
- **Prijavljeni uporabniki**, ki v katalog dodajajo nove igre in urejajo obstoječe.

## Načrtovane funkcionalnosti

- seznam vseh iger
- iskanje iger po imenu
- filter po žanru
- podrobnosti igre z oceno
- dodajanje in urejanje igre (samo za prijavljene uporabnike)
- prijava in registracija

## Strani

| Pot | Stran |
| --- | --- |
| `/` | Domača stran |
| `/igre` | Seznam iger z iskanjem in filtrom po žanru |
| `/igre/:id` | Podrobnosti igre z oceno |
| `/igre/nova` | Dodajanje nove igre |
| `/igre/:id/uredi` | Urejanje obstoječe igre |
| `/prijava` | Prijava |
| `/registracija` | Registracija |
| `*` | Stran 404 – stran ne obstaja |

## Namestitev in zagon

Potrebuješ [Node.js](https://nodejs.org/) (različica 20 ali novejša) in Git.

```bash
git clone <url-repozitorija>
cd gamevault
npm install
npm run dev
```

Aplikacija se nato odpre na naslovu, ki ga izpiše ukaz (običajno `http://localhost:5173`).

Ostali ukazi:

- `npm run build` – zgradi produkcijsko različico v mapo `dist`
- `npm run preview` – lokalno prikaže zgrajeno različico
- `npm run lint` – preveri kodo z linterjem

## Tehnologije

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- CSS
