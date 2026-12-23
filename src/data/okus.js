import { zanri } from './igre'

// Zadnji izbrani žanr shranimo v localStorage (shramba v brskalniku),
// zato si ga aplikacija zapomni tudi po osvežitvi strani.
const kljuc = 'gamevault-zanr'

export function shraniZanr(zanr) {
  localStorage.setItem(kljuc, zanr)
}

// Vrne shranjeni žanr ali '' (če ga še ni ali ni več v katalogu).
export function preberiZanr() {
  const zanr = localStorage.getItem(kljuc)
  return zanri.includes(zanr) ? zanr : ''
}
