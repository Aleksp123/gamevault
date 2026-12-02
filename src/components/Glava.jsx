import { Link } from 'react-router'
import Navigacija from './Navigacija'
import './Glava.css'

function Glava() {
  return (
    <header className="glava">
      {/* Skip link: viden samo ob fokusu s tipkovnico, skoči mimo navigacije na vsebino. */}
      <a className="glava__preskok" href="#vsebina">
        Preskoči na vsebino
      </a>
      <div className="glava__vrstica">
        <Link className="glava__logotip" to="/">
          GameVault
        </Link>
        <Navigacija />
      </div>
    </header>
  )
}

export default Glava
