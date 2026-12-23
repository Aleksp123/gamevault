import { useContext, useState } from 'react'
import { PodatkiContext } from '../data/PodatkiContext'
import Gumb from './Gumb'
import IzbiraZvezdic from './IzbiraZvezdic'
import Sporocilo from './Sporocilo'
import VnosnoPolje from './VnosnoPolje'

// Obrazec za novo mnenje. Če uporabnik mnenje že ima (mojeMnenje), ga ureja.
function ObrazecMnenja({ idIgre, mojeMnenje }) {
  const { shraniMnenje, izbrisiMnenje } = useContext(PodatkiContext)
  const [zvezdice, setZvezdice] = useState(mojeMnenje ? mojeMnenje.zvezdice : 0)
  const [besedilo, setBesedilo] = useState(mojeMnenje ? mojeMnenje.besedilo : '')
  const [napake, setNapake] = useState({})
  const [obvestilo, setObvestilo] = useState('')

  function obOddaji(e) {
    e.preventDefault()
    const noveNapake = {}
    if (zvezdice === 0) {
      noveNapake.zvezdice = 'Izberi število zvezdic.'
    }
    if (besedilo.trim() === '') {
      noveNapake.besedilo = 'Napiši mnenje.'
    }
    setNapake(noveNapake)

    if (Object.keys(noveNapake).length === 0) {
      shraniMnenje(idIgre, zvezdice, besedilo)
      setObvestilo('Mnenje je shranjeno.')
    } else {
      setObvestilo('')
    }
  }

  function obIzbrisu() {
    izbrisiMnenje(idIgre)
    setZvezdice(0)
    setBesedilo('')
    setNapake({})
    setObvestilo('Mnenje je izbrisano.')
  }

  return (
    <form className="obrazec" onSubmit={obOddaji} noValidate>
      <IzbiraZvezdic vrednost={zvezdice} onSpremeni={setZvezdice} napaka={napake.zvezdice} />
      <VnosnoPolje
        oznaka="Tvoje mnenje"
        id="besedilo"
        name="besedilo"
        type="textarea"
        value={besedilo}
        onChange={(e) => setBesedilo(e.target.value)}
        napaka={napake.besedilo}
      />
      <div className="obrazec__gumbi">
        <Gumb type="submit">{mojeMnenje ? 'Posodobi mnenje' : 'Objavi mnenje'}</Gumb>
        {mojeMnenje && (
          <Gumb vrsta="sekundarni" onClick={obIzbrisu}>
            Izbriši mnenje
          </Gumb>
        )}
      </div>
      {obvestilo && <Sporocilo vrsta="uspeh">{obvestilo}</Sporocilo>}
    </form>
  )
}

export default ObrazecMnenja
