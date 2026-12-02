import { Outlet } from 'react-router'
import Glava from '../components/Glava'
import Noga from '../components/Noga'
import './GlavnaPostavitev.css'

// Skupna postavitev za vse strani: glava, vsebina in noga.
// <Outlet /> je mesto, kamor React Router izriše trenutno stran.
function GlavnaPostavitev() {
  return (
    <div className="postavitev">
      <Glava />
      <main className="postavitev__vsebina" id="vsebina" tabIndex={-1}>
        <Outlet />
      </main>
      <Noga />
    </div>
  )
}

export default GlavnaPostavitev
