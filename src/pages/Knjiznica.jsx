import { useContext } from 'react'
import { igre } from '../data/igre'
import { PodatkiContext } from '../data/PodatkiContext'
import GumbPovezava from '../components/GumbPovezava'
import KarticaIgre from '../components/KarticaIgre'
import PotrebnaPrijava from '../components/PotrebnaPrijava'

function Knjiznica() {
  const { uporabnik } = useContext(PodatkiContext)

  if (!uporabnik) {
    return (
      <>
        <h1>Moja knjižnica</h1>
        <PotrebnaPrijava besedilo="Za ogled knjižnice se prijavi." />
      </>
    )
  }

  const mojeIgre = igre.filter((igra) => uporabnik.knjiznica.includes(igra.id))

  return (
    <>
      <h1>Moja knjižnica</h1>
      {mojeIgre.length === 0 ? (
        <>
          <p>V knjižnici še nimaš iger.</p>
          <div>
            <GumbPovezava to="/igre">Brskaj po igrah</GumbPovezava>
          </div>
        </>
      ) : (
        <>
          <h2>Število iger: {mojeIgre.length}</h2>
          <ul className="mreza-iger">
            {mojeIgre.map((igra) => (
              <li key={igra.id}>
                <KarticaIgre igra={igra} />
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}

export default Knjiznica
