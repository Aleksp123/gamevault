import './Cena.css'

// Prikaže ceno v evrih s slovensko decimalno vejico (npr. 29,99 €).
// Cena 0 pomeni brezplačno igro.
function Cena({ vrednost }) {
  const besedilo = vrednost === 0 ? 'Brezplačno' : `${vrednost.toFixed(2).replace('.', ',')} €`

  return <span className="cena">{besedilo}</span>
}

export default Cena
