import { Link } from 'react-router'
import './Gumb.css'

// Povezava, ki je videti kot Gumb. Uporabimo jo, ko klik vodi na drugo stran
// (za dejanja na isti strani uporabimo Gumb, ki je <button>).
// "state" so neobvezni podatki, ki jih pošljemo naslednji strani.
function GumbPovezava({ to, state, vrsta = 'primarni', children }) {
  return (
    <Link className={`gumb gumb--${vrsta}`} to={to} state={state}>
      {children}
    </Link>
  )
}

export default GumbPovezava
