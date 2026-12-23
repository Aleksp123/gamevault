// Branje in pisanje v localStorage (shramba v brskalniku).
// localStorage hrani samo besedilo, zato podatke pretvorimo v JSON in nazaj.

export function preberi(kljuc, privzeto) {
  try {
    // Če ključa še ni, getItem vrne null in uporabimo privzeto vrednost.
    return JSON.parse(localStorage.getItem(kljuc)) ?? privzeto
  } catch {
    return privzeto // zapis je pokvarjen
  }
}

export function shrani(kljuc, vrednost) {
  localStorage.setItem(kljuc, JSON.stringify(vrednost))
}
