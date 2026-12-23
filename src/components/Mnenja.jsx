import { useContext } from 'react'
import { PodatkiContext } from '../data/PodatkiContext'
import ObrazecMnenja from './ObrazecMnenja'
import Ocena from './Ocena'
import PotrebnaPrijava from './PotrebnaPrijava'
import Sekcija from './Sekcija'
import './Mnenja.css'

// Mnenja o eni igri: obrazec (samo za prijavljene) in seznam vseh mnenj.
function Mnenja({ idIgre }) {
  const { uporabnik, mnenja } = useContext(PodatkiContext)
  const mnenjaIgre = mnenja.filter((mnenje) => mnenje.idIgre === idIgre)

  return (
    <Sekcija naslov={`Mnenja igralcev (${mnenjaIgre.length})`}>
      {uporabnik ? (
        // key: ob zamenjavi igre ali uporabnika se obrazec ponastavi
        <ObrazecMnenja
          key={`${idIgre}-${uporabnik.email}`}
          idIgre={idIgre}
          mojeMnenje={mnenjaIgre.find((mnenje) => mnenje.email === uporabnik.email)}
        />
      ) : (
        <PotrebnaPrijava besedilo="Za oddajo mnenja se prijavi." />
      )}

      {mnenjaIgre.length === 0 ? (
        <p className="mnenja__prazno">Te igre ni ocenil še nihče.</p>
      ) : (
        <ul className="mnenja__seznam">
          {mnenjaIgre.map((mnenje) => (
            <li className="mnenja__mnenje" key={mnenje.email}>
              <h3 className="mnenja__avtor">{mnenje.uporabniskoIme}</h3>
              <Ocena vrednost={mnenje.zvezdice} />
              <p className="mnenja__besedilo">{mnenje.besedilo}</p>
              <p className="mnenja__datum">{mnenje.datum}</p>
            </li>
          ))}
        </ul>
      )}
    </Sekcija>
  )
}

export default Mnenja
