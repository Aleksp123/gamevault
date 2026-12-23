import { useContext, useState } from 'react'
import { Link } from 'react-router'
import { igre } from '../data/igre'
import { PodatkiContext } from '../data/PodatkiContext'
import Cena from '../components/Cena'
import Gumb from '../components/Gumb'
import GumbPovezava from '../components/GumbPovezava'
import PotrebnaPrijava from '../components/PotrebnaPrijava'
import Sporocilo from '../components/Sporocilo'
import './Kosarica.css'

function Kosarica() {
  const { uporabnik, odstraniIzKosarice, kupi } = useContext(PodatkiContext)
  const [kupljeno, setKupljeno] = useState(false)

  if (!uporabnik) {
    return (
      <>
        <h1>Košarica</h1>
        <PotrebnaPrijava besedilo="Za ogled košarice se prijavi." />
      </>
    )
  }

  // V košarici so shranjeni samo id-ji, podatke o igrah poiščemo v katalogu.
  const igreVKosarici = igre.filter((igra) => uporabnik.kosarica.includes(igra.id))
  const skupaj = igreVKosarici.reduce((vsota, igra) => vsota + igra.cena, 0)

  function obNakupu() {
    kupi(uporabnik.kosarica)
    setKupljeno(true)
  }

  return (
    <>
      <h1>Košarica</h1>

      {kupljeno && (
        <Sporocilo vrsta="uspeh">Nakup je uspel. Igre so v tvoji knjižnici.</Sporocilo>
      )}

      {igreVKosarici.length === 0 ? (
        <>
          <p>Košarica je prazna.</p>
          <div className="kosarica__gumbi">
            <GumbPovezava to="/igre">Brskaj po igrah</GumbPovezava>
            <GumbPovezava to="/knjiznica" vrsta="sekundarni">
              Moja knjižnica
            </GumbPovezava>
          </div>
        </>
      ) : (
        <>
          <ul className="kosarica__seznam">
            {igreVKosarici.map((igra) => (
              <li className="kosarica__igra" key={igra.id}>
                <img className="kosarica__slika" src={igra.slika} alt="" width="640" height="360" />
                <Link className="kosarica__naziv" to={`/igre/${igra.id}`}>
                  {igra.naziv}
                </Link>
                <Cena vrednost={igra.cena} />
                <Gumb
                  vrsta="sekundarni"
                  oznaka={`Odstrani ${igra.naziv} iz košarice`}
                  onClick={() => odstraniIzKosarice(igra.id)}
                >
                  Odstrani
                </Gumb>
              </li>
            ))}
          </ul>
          <p aria-live="polite">
            Skupaj: <Cena vrednost={skupaj} />
          </p>
          <div>
            <Gumb onClick={obNakupu}>Kupi</Gumb>
          </div>
          <p className="kosarica__opomba">Nakup je navidezen, ničesar ne plačaš.</p>
        </>
      )}
    </>
  )
}

export default Kosarica
