import { useState } from 'react'
import { NavLink } from 'react-router'
import './Navigacija.css'

const povezave = [
  { pot: '/', besedilo: 'Domov' },
  { pot: '/igre', besedilo: 'Igre' },
  { pot: '/igre/nova', besedilo: 'Dodaj igro' },
  { pot: '/prijava', besedilo: 'Prijava' },
]

function Navigacija() {
  // Ali je meni na telefonu odprt.
  const [odprt, setOdprt] = useState(false)

  function preklopiMeni() {
    setOdprt(!odprt)
  }

  function zapriMeni() {
    setOdprt(false)
  }

  return (
    <nav className="navigacija" aria-label="Glavna navigacija">
      <button
        className="navigacija__gumb"
        type="button"
        aria-label="Odpri meni"
        aria-expanded={odprt}
        aria-controls="glavni-meni"
        onClick={preklopiMeni}
      >
        <span className="navigacija__crta" aria-hidden="true"></span>
        <span className="navigacija__crta" aria-hidden="true"></span>
        <span className="navigacija__crta" aria-hidden="true"></span>
      </button>

      <ul
        className={odprt ? 'navigacija__seznam navigacija__seznam--odprt' : 'navigacija__seznam'}
        id="glavni-meni"
      >
        {povezave.map((povezava) => (
          <li key={povezava.pot}>
            {/* NavLink sam doda razred "active", ko se pot ujema s trenutnim URL-jem.
                "end" pomeni, da mora biti ujemanje točno (sicer bi bil "/" aktiven povsod). */}
            <NavLink className="navigacija__povezava" to={povezava.pot} end onClick={zapriMeni}>
              {povezava.besedilo}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigacija
