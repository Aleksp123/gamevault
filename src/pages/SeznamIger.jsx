import { useState } from 'react'
import { igre, zanri } from '../data/igre'
import IskalnaVrstica from '../components/IskalnaVrstica'
import FilterZanra from '../components/FilterZanra'
import KarticaIgre from '../components/KarticaIgre'
import './SeznamIger.css'

function SeznamIger() {
  const [iskanje, setIskanje] = useState('')
  const [izbranZanr, setIzbranZanr] = useState('')

  // Seznam ob vsakem izrisu znova filtriramo iz vseh iger.
  // Igra ostane, če naziv vsebuje iskano besedilo IN se ujema žanr.
  const iskanoBesedilo = iskanje.trim().toLowerCase()
  const najdeneIgre = igre.filter((igra) => {
    const ujemaNaziv = igra.naziv.toLowerCase().includes(iskanoBesedilo)
    const ujemaZanr = izbranZanr === '' || igra.zanr === izbranZanr
    return ujemaNaziv && ujemaZanr
  })

  return (
    <>
      <h1>Igre</h1>
      <p>Prebrskaj katalog, poišči igro po imenu ali izberi žanr, ki te zanima.</p>

      <div className="seznam-iger__filtri">
        <IskalnaVrstica vrednost={iskanje} onSpremeni={setIskanje} />
        <FilterZanra zanri={zanri} izbran={izbranZanr} onSpremeni={setIzbranZanr} />
      </div>

      {/* h2 je naslov rezultatov (naslovi kartic so h3).
          aria-live: bralnik zaslona prebere novo število, ko se spremeni. */}
      <h2 className="seznam-iger__stevilo" aria-live="polite">
        Najdenih iger: {najdeneIgre.length}
      </h2>

      {najdeneIgre.length === 0 ? (
        <p className="seznam-iger__prazno">Ni najdenih iger.</p>
      ) : (
        <ul className="mreza-iger seznam-iger__mreza">
          {najdeneIgre.map((igra) => (
            <li key={igra.id}>
              <KarticaIgre igra={igra} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default SeznamIger
