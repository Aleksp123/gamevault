import './Sekcija.css'

// Ovije vsebino (children) v <section> z naslovom <h2>.
function Sekcija({ naslov, children }) {
  return (
    <section className="sekcija">
      <h2 className="sekcija__naslov">{naslov}</h2>
      {children}
    </section>
  )
}

export default Sekcija
