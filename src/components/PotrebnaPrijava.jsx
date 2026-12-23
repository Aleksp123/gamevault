import { useLocation } from 'react-router'
import GumbPovezava from './GumbPovezava'

// Obvestilo z gumbom za prijavo. V state zapišemo trenutno stran,
// da se uporabnik po prijavi vrne nanjo.
function PotrebnaPrijava({ besedilo }) {
  const { pathname } = useLocation()

  return (
    <>
      <p>{besedilo}</p>
      <div>
        <GumbPovezava to="/prijava" state={{ nazaj: pathname }}>
          Prijava
        </GumbPovezava>
      </div>
    </>
  )
}

export default PotrebnaPrijava
