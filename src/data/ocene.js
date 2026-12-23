// Če ima igra mnenja uporabnikov, je ocena povprečje njihovih zvezdic.
// Dokler mnenj ni, vrnemo testno oceno iz igre.js.
export function izracunajOceno(igra, mnenja) {
  const mnenjaIgre = mnenja.filter((mnenje) => mnenje.idIgre === igra.id)
  if (mnenjaIgre.length === 0) {
    return igra.ocena
  }
  const vsota = mnenjaIgre.reduce((sestevek, mnenje) => sestevek + mnenje.zvezdice, 0)
  return vsota / mnenjaIgre.length
}
