import { useParams } from 'react-router'

function PodrobnostiIgre() {
  // useParams vrne objekt z dinamičnimi deli poti – za /igre/3 je to { id: '3' }.
  const { id } = useParams()

  return (
    <>
      <h1>Podrobnosti igre</h1>
      <p>Igra z id: {id}</p>
    </>
  )
}

export default PodrobnostiIgre
