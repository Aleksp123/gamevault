import { Routes, Route } from 'react-router'
import GlavnaPostavitev from './layouts/GlavnaPostavitev'
import Domov from './pages/Domov'
import SeznamIger from './pages/SeznamIger'
import PodrobnostiIgre from './pages/PodrobnostiIgre'
import ObrazecIgre from './pages/ObrazecIgre'
import Prijava from './pages/Prijava'
import Registracija from './pages/Registracija'
import Kosarica from './pages/Kosarica'
import Knjiznica from './pages/Knjiznica'
import StranNiNajdena from './pages/StranNiNajdena'

// Vse poti so gnezdene v GlavnaPostavitev, zato imajo vse strani
// isto glavo in nogo. Stran se izriše na mestu <Outlet /> v postavitvi.
function App() {
  return (
    <Routes>
      <Route element={<GlavnaPostavitev />}>
        <Route path="/" element={<Domov />} />
        <Route path="/igre" element={<SeznamIger />} />
        {/* Različna key povesta Reactu, da sta to dva različna obrazca – ob prehodu
            z urejanja na dodajanje se stanje obrazca ponastavi. */}
        <Route path="/igre/nova" element={<ObrazecIgre key="nova" />} />
        <Route path="/igre/:id" element={<PodrobnostiIgre />} />
        <Route path="/igre/:id/uredi" element={<ObrazecIgre key="uredi" />} />
        <Route path="/prijava" element={<Prijava />} />
        <Route path="/registracija" element={<Registracija />} />
        <Route path="/kosarica" element={<Kosarica />} />
        <Route path="/knjiznica" element={<Knjiznica />} />
        <Route path="*" element={<StranNiNajdena />} />
      </Route>
    </Routes>
  )
}

export default App
