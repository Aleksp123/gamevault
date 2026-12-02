import './Ocena.css'

// Prikaže oceno (0–5) z zvezdicami in številko.
// Polne zvezdice so položene čez prazne in odrezane na pravo širino,
// zato se lepo prikažejo tudi polovične ocene (npr. 4.5).
function Ocena({ vrednost }) {
  const odstotek = (vrednost / 5) * 100
  const besediloOcene = vrednost.toFixed(1)

  return (
    <div className="ocena" role="img" aria-label={`Ocena ${besediloOcene} od 5`}>
      <span className="ocena__zvezdice">
        <span className="ocena__prazne">★★★★★</span>
        <span className="ocena__polne" style={{ width: `${odstotek}%` }}>
          ★★★★★
        </span>
      </span>
      <span className="ocena__stevilka">{besediloOcene}</span>
    </div>
  )
}

export default Ocena
