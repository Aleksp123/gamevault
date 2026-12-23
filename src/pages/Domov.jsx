import { useContext } from 'react'
import { Link } from 'react-router'
import { igre, zanri } from '../data/igre'
import { preberiZanr, shraniZanr } from '../data/okus'
import { PodatkiContext } from '../data/PodatkiContext'
import { izracunajOceno } from '../data/ocene'
import Hero from '../components/Hero'
import Sekcija from '../components/Sekcija'
import KarticaIgre from '../components/KarticaIgre'
import GumbPovezava from '../components/GumbPovezava'
import './Domov.css'

// sort() spremeni seznam, na katerem ga pokličemo. Zato najprej naredimo
// kopijo ([...igre]), da originalni seznam iger ostane nespremenjen.
const najnovejse = [...igre].sort((a, b) => b.leto - a.leto).slice(0, 4)

function Domov() {
  const { mnenja } = useContext(PodatkiContext)

  // Ocene so odvisne od mnenj uporabnikov, zato igre razvrstimo ob vsakem izrisu.
  function primerjajOceni(a, b) {
    return izracunajOceno(b, mnenja) - izracunajOceno(a, mnenja)
  }
  const najboljeOcenjene = [...igre].sort(primerjajOceni).slice(0, 4)

  // Žanr, ki ga je uporabnik nazadnje izbral ('' = še nobenega).
  const najljubsiZanr = preberiZanr()
  // filter vrne nov seznam, zato tu kopija pred sort ni potrebna.
  const zaTvojOkus = igre
    .filter((igra) => igra.zanr === najljubsiZanr)
    .sort(primerjajOceni)
    .slice(0, 4)

  return (
    <>
      <Hero
        naslov="Odkrij svojo naslednjo najljubšo igro"
        podnaslov="Prebrskaj katalog iger, primerjaj ocene in poišči igro, ki ti bo zapolnila naslednji večer."
      >
        <GumbPovezava to="/igre">Brskaj po igrah</GumbPovezava>
        <GumbPovezava to="/igre/nova" vrsta="sekundarni">
          Dodaj igro
        </GumbPovezava>
      </Hero>

      <Sekcija naslov="Za tvoj okus">
        {najljubsiZanr === '' ? (
          <p>
            <Link to="/igre">Izberi žanr na seznamu iger</Link> in tukaj ti bomo priporočili igre.
          </p>
        ) : (
          <>
            <p className="domov__opis">Ker te zanima žanr {najljubsiZanr}:</p>
            <ul className="mreza-iger domov__mreza">
              {zaTvojOkus.map((igra) => (
                <li key={igra.id}>
                  <KarticaIgre igra={igra} />
                </li>
              ))}
            </ul>
          </>
        )}
      </Sekcija>

      <Sekcija naslov="Najbolje ocenjene">
        <ul className="mreza-iger domov__mreza">
          {najboljeOcenjene.map((igra) => (
            <li key={igra.id}>
              <KarticaIgre igra={igra} />
            </li>
          ))}
        </ul>
      </Sekcija>

      <Sekcija naslov="Najnovejše">
        <ul className="mreza-iger domov__mreza">
          {najnovejse.map((igra) => (
            <li key={igra.id}>
              <KarticaIgre igra={igra} />
            </li>
          ))}
        </ul>
      </Sekcija>

      <Sekcija naslov="Žanri">
        <ul className="domov__zanri">
          {zanri.map((zanr) => (
            <li key={zanr}>
              <Link
                className="domov__zanr"
                to={`/igre?zanr=${encodeURIComponent(zanr)}`}
                onClick={() => shraniZanr(zanr)}
              >
                {zanr}
              </Link>
            </li>
          ))}
        </ul>
      </Sekcija>
    </>
  )
}

export default Domov
