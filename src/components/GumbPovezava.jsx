import { Link } from 'react-router'
import './Gumb.css'

// Povezava, ki je videti kot Gumb. Uporabimo jo, ko klik vodi na drugo stran
// (za dejanja na isti strani uporabimo Gumb, ki je <button>).
function GumbPovezava({ to, vrsta = 'primarni', children }) {
  return (
    <Link className={`gumb gumb--${vrsta}`} to={to}>
      {children}
    </Link>
  )
}

export default GumbPovezava
