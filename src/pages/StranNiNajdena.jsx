import GumbPovezava from '../components/GumbPovezava'
import './StranNiNajdena.css'

function StranNiNajdena() {
  return (
    <div className="ni-najdena">
      <h1 className="ni-najdena__naslov">404 – Game Over</h1>
      <p>Stran, ki jo iščeš, ne obstaja. Morda je bila izbrisana ali pa si zašel s poti.</p>
      <GumbPovezava to="/">Respawn</GumbPovezava>
    </div>
  )
}

export default StranNiNajdena
