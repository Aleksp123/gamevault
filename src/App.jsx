import { useState } from 'react'
import './App.css'
import Gumb from './components/Gumb'
import VnosnoPolje from './components/VnosnoPolje'
import Sekcija from './components/Sekcija'
import Znacka from './components/Znacka'
import Ocena from './components/Ocena'

// Začasni prikaz vseh komponent. V naslednji fazi ga zamenjamo z Routerjem.
function App() {
  const [ime, setIme] = useState('')
  const [email, setEmail] = useState('napacen-email')

  return (
    <main className="prikaz">
      <h1>GameVault</h1>

      <Sekcija naslov="Prikaz komponent">
        <div className="prikaz__vrstica">
          <Gumb besedilo="Primarni gumb" />
          <Gumb vrsta="sekundarni">Sekundarni gumb</Gumb>
          <Gumb besedilo="Onemogočen" disabled />
        </div>

        <VnosnoPolje
          oznaka="Ime igre"
          id="ime-igre"
          value={ime}
          onChange={(e) => setIme(e.target.value)}
          placeholder="npr. Hollow Knight"
        />
        <VnosnoPolje
          oznaka="E-pošta"
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          napaka="Vnesi veljaven e-poštni naslov."
        />

        <div className="prikaz__vrstica">
          <Znacka besedilo="RPG" />
          <Znacka besedilo="Akcija" />
          <Znacka besedilo="PC" />
        </div>

        <div className="prikaz__vrstica">
          <Ocena vrednost={4.5} />
          <Ocena vrednost={3} />
          <Ocena vrednost={0} />
        </div>
      </Sekcija>
    </main>
  )
}

export default App
