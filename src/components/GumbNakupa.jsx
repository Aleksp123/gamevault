import { useContext } from 'react'
import { useLocation } from 'react-router'
import { PodatkiContext } from '../data/PodatkiContext'
import Gumb from './Gumb'
import GumbPovezava from './GumbPovezava'

// Pokaže pravi gumb glede na to, ali je uporabnik prijavljen
// in ali igro že ima v knjižnici oziroma v košarici.
function GumbNakupa({ igra }) {
  const { uporabnik, dodajVKosarico, kupi } = useContext(PodatkiContext)
  const { pathname } = useLocation()

  if (!uporabnik) {
    return (
      <GumbPovezava to="/prijava" state={{ nazaj: pathname }}>
        Prijavi se za nakup
      </GumbPovezava>
    )
  }
  if (uporabnik.knjiznica.includes(igra.id)) {
    return <GumbPovezava to="/knjiznica">V tvoji knjižnici</GumbPovezava>
  }
  if (uporabnik.kosarica.includes(igra.id)) {
    return <GumbPovezava to="/kosarica">Poglej v košarico</GumbPovezava>
  }
  if (igra.cena === 0) {
    return <Gumb onClick={() => kupi([igra.id])}>Dodaj v knjižnico</Gumb>
  }
  return <Gumb onClick={() => dodajVKosarico(igra.id)}>Dodaj v košarico</Gumb>
}

export default GumbNakupa
