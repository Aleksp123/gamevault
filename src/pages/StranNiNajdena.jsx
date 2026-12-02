import { Link } from 'react-router'
import './StranNiNajdena.css'

function StranNiNajdena() {
  return (
    <div className="ni-najdena">
      <h1 className="ni-najdena__naslov">404 – Game Over</h1>
      <p>Stran, ki jo iščeš, ne obstaja. Morda je bila izbrisana ali pa si zašel s poti.</p>
      <Link className="ni-najdena__povezava" to="/">
        Respawn
      </Link>
    </div>
  )
}

export default StranNiNajdena
