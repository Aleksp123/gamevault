import { Link } from 'react-router'
import { igre, zanri } from '../data/igre'
import Hero from '../components/Hero'
import Sekcija from '../components/Sekcija'
import KarticaIgre from '../components/KarticaIgre'
import GumbPovezava from '../components/GumbPovezava'
import './Domov.css'

// sort() spremeni seznam, na katerem ga pokličemo. Zato najprej naredimo
// kopijo ([...igre]), da originalni seznam iger ostane nespremenjen.
const najboljeOcenjene = [...igre].sort((a, b) => b.ocena - a.ocena).slice(0, 4)
const najnovejse = [...igre].sort((a, b) => b.leto - a.leto).slice(0, 4)

function Domov() {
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
              <Link className="domov__zanr" to="/igre">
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
