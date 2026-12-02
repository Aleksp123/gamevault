import { useParams } from 'react-router'
import { igre } from '../data/igre'
import Ocena from '../components/Ocena'
import Znacka from '../components/Znacka'
import Cena from '../components/Cena'
import GumbPovezava from '../components/GumbPovezava'
import './PodrobnostiIgre.css'

function PodrobnostiIgre() {
  // useParams vrne dele poti kot NIZE – za /igre/3 je id enak '3', ne 3.
  // V podatkih je id število, zato ga pretvorimo, sicer '3' === 3 ne bi veljalo.
  const { id } = useParams()
  const igra = igre.find((element) => element.id === Number(id))

  // find vrne undefined, če igre s tem id-jem ni.
  if (!igra) {
    return (
      <>
        <h1>Igra ne obstaja</h1>
        <p>Igre s tem id-jem ni v katalogu.</p>
        <div>
          <GumbPovezava to="/igre">Nazaj na seznam</GumbPovezava>
        </div>
      </>
    )
  }

  return (
    <article className="podrobnosti">
      <img
        className="podrobnosti__slika"
        src={igra.slika}
        alt={`Naslovnica igre ${igra.naziv}`}
        width="640"
        height="360"
      />

      <div className="podrobnosti__besedilo">
        <h1>{igra.naziv}</h1>
        <Ocena vrednost={igra.ocena} />

        <ul className="podrobnosti__znacke" aria-label="Žanr in platforme">
          <li>
            <Znacka besedilo={igra.zanr} />
          </li>
          {igra.platforme.map((platforma) => (
            <li key={platforma}>
              <Znacka besedilo={platforma} />
            </li>
          ))}
        </ul>

        <dl className="podrobnosti__podatki">
          <dt>Cena</dt>
          <dd>
            <Cena vrednost={igra.cena} />
          </dd>
          <dt>Razvijalec</dt>
          <dd>{igra.razvijalec}</dd>
          <dt>Leto izida</dt>
          <dd>{igra.leto}</dd>
        </dl>

        <p>{igra.opis}</p>

        <div className="podrobnosti__gumbi">
          <GumbPovezava to={`/igre/${igra.id}/uredi`}>Uredi igro</GumbPovezava>
          <GumbPovezava to="/igre" vrsta="sekundarni">
            Nazaj na seznam
          </GumbPovezava>
        </div>
      </div>
    </article>
  )
}

export default PodrobnostiIgre
