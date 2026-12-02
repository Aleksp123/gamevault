import './Noga.css'

// Letnico izračunamo enkrat, ko se datoteka naloži (ne ob vsakem izrisu).
const letnica = new Date().getFullYear()

function Noga() {
  return (
    <footer className="noga">
      <p>© {letnica} GameVault</p>
      <p className="noga__opis">Katalog iger z ocenami – šolski projekt.</p>
    </footer>
  )
}

export default Noga
