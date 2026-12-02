import { useParams } from 'react-router'

// Ista stran se uporablja za dodajanje (/igre/nova) in urejanje (/igre/:id/uredi).
// Če je v poti id, urejamo obstoječo igro, sicer dodajamo novo.
function ObrazecIgre() {
  const { id } = useParams()

  return (
    <>
      <h1>{id ? 'Uredi igro' : 'Dodaj igro'}</h1>
      <p>Tukaj bo obrazec za vnos podatkov o igri.</p>
    </>
  )
}

export default ObrazecIgre
