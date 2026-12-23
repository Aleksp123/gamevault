import { useContext } from 'react'
import { Link } from 'react-router'
import { PodatkiContext } from '../data/PodatkiContext'
import { izracunajOceno } from '../data/ocene'
import Znacka from './Znacka'
import Ocena from './Ocena'
import Cena from './Cena'
import './KarticaIgre.css'

// Kartica ene igre v mreži. Celotna kartica je povezava na podrobnosti igre.
function KarticaIgre({ igra }) {
  const { mnenja } = useContext(PodatkiContext)

  return (
    <article className="kartica-igre">
      <Link className="kartica-igre__povezava" to={`/igre/${igra.id}`}>
        <img
          className="kartica-igre__slika"
          src={igra.slika}
          alt={`Naslovnica igre ${igra.naziv}`}
          width="640"
          height="360"
          loading="lazy"
        />
        <div className="kartica-igre__vsebina">
          <h3 className="kartica-igre__naziv">{igra.naziv}</h3>
          <Znacka besedilo={igra.zanr} />
          <div className="kartica-igre__noga">
            <Ocena vrednost={izracunajOceno(igra, mnenja)} />
            <Cena vrednost={igra.cena} />
          </div>
        </div>
      </Link>
    </article>
  )
}

export default KarticaIgre
