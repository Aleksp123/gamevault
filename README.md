# GameVault

GameVault je spletni katalog videoiger z ocenami – nekakšen mini Steam. Uporabniki brskajo po igrah, jih iščejo in filtrirajo po žanru ter si ogledajo podrobnosti posamezne igre. Prijavljeni uporabniki lahko igre tudi dodajajo in urejajo.

Projekt je zaenkrat samo frontend (React). Baze podatkov še ni, zato aplikacija uporablja testne podatke iz datoteke `src/data/igre.js`, obrazci pa podatke preverijo, a jih še ne shranijo.

## Ciljni uporabniki

- **Igralci**, ki iščejo nove igre in želijo hitro videti, kakšne ocene imajo.
- **Prijavljeni uporabniki**, ki v katalog dodajajo nove igre in urejajo obstoječe.

## Funkcionalnosti

Narejeno:

- domača stran z uvodom, najbolje ocenjenimi in najnovejšimi igrami ter seznamom žanrov
- seznam vseh iger (50 testnih iger) v odzivni mreži kartic
- iskanje iger po nazivu (ne loči velikih in malih črk)
- filter po žanru (Akcija, RPG, Strategija, Šport, Peskovnik)
- priporočila „Za tvoj okus“ na domači strani glede na nazadnje izbrani žanr (shranjen v `localStorage`)
- podrobnosti igre z oceno v zvezdicah, žanrom, platformami, ceno, razvijalcem in letom
- obrazec za dodajanje in urejanje igre z validacijo
- obrazca za prijavo in registracijo z validacijo
- navigacija s hamburger menijem na telefonu, stran 404 („Game Over“)

Načrtovano (po povezavi z bazo):

- shranjevanje novih in urejenih iger
- prava prijava in registracija; dodajanje in urejanje samo za prijavljene uporabnike

## Strani

| Pot | Stran | Komponenta |
| --- | --- | --- |
| `/` | Domača stran | `Domov` |
| `/igre` | Seznam iger z iskanjem in filtrom po žanru | `SeznamIger` |
| `/igre/:id` | Podrobnosti igre z oceno | `PodrobnostiIgre` |
| `/igre/nova` | Dodajanje nove igre | `ObrazecIgre` |
| `/igre/:id/uredi` | Urejanje obstoječe igre | `ObrazecIgre` |
| `/prijava` | Prijava | `Prijava` |
| `/registracija` | Registracija | `Registracija` |
| `*` | Stran 404 – stran ne obstaja | `StranNiNajdena` |

## Namestitev in zagon

Potrebuješ [Node.js](https://nodejs.org/) (različica 20.19 ali novejša) in Git.

```bash
git clone https://github.com/Aleksp123/gamevault.git
cd gamevault
npm install
npm run dev
```

Aplikacija se nato odpre na naslovu, ki ga izpiše ukaz (običajno `http://localhost:5173`).

Ostali ukazi:

- `npm run build` – zgradi produkcijsko različico v mapo `dist`
- `npm run preview` – lokalno prikaže zgrajeno različico
- `npm run lint` – preveri kodo z linterjem (oxlint)

## Struktura projekta

```
public/
  favicon.svg        ikona aplikacije
  igre/              lastne SVG ilustracije iger
src/
  main.jsx           vstopna točka, BrowserRouter
  App.jsx            določitev poti (Routes)
  index.css          globalni slog in CSS spremenljivke
  components/        ponovno uporabne komponente (vsaka s svojim CSS)
  layouts/           GlavnaPostavitev (glava, vsebina z Outlet, noga)
  pages/             strani aplikacije
  data/igre.js       testni podatki (igre in žanri)
  assets/            slike za uvoz v kodo (zaenkrat prazno)
```

Komponente: `Cena`, `FilterZanra`, `Glava`, `Gumb`, `GumbPovezava`, `Hero`, `IskalnaVrstica`, `IzbirnoPolje`, `KarticaIgre`, `Navigacija`, `Noga`, `Ocena`, `Sekcija`, `Sporocilo`, `VnosnoPolje`, `Znacka`.

## Tehnologije

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- CSS (brez knjižnic, mobile-first, CSS spremenljivke)

## Slike iger

Slike iger se naložijo z uradnih strežnikov (Steam, Microsoft Store, Blizzard), zato je potrebna internetna povezava. So last svojih založnikov in uporabljene samo za šolski projekt.
