import './Sporocilo.css'

// Obvestilo za uporabnika. Bralnik zaslona ga prebere takoj, ko se pojavi:
// role="alert" za napake (prekine, kar bere) in role="status" za uspeh (počaka).
function Sporocilo({ vrsta, children }) {
  return (
    <div className={`sporocilo sporocilo--${vrsta}`} role={vrsta === 'napaka' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}

export default Sporocilo
