import { useState } from 'react'
import { Link } from 'react-router'
import VnosnoPolje from '../components/VnosnoPolje'
import Gumb from '../components/Gumb'
import Sporocilo from '../components/Sporocilo'

// Preprost preizkus oblike e-pošte: nekaj@nekaj.nekaj (brez presledkov).
const vzorecEposte = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function preveriPodatke(podatki) {
  const napake = {}

  if (podatki.email.trim() === '') {
    napake.email = 'Vnesi e-poštni naslov.'
  } else if (!vzorecEposte.test(podatki.email)) {
    napake.email = 'Vnesi veljaven e-poštni naslov.'
  }
  if (podatki.geslo === '') {
    napake.geslo = 'Vnesi geslo.'
  }

  return napake
}

function Prijava() {
  const [podatki, setPodatki] = useState({ email: '', geslo: '' })
  const [napake, setNapake] = useState({})
  const [uspeh, setUspeh] = useState(false)

  function obSpremembi(e) {
    const { name, value } = e.target
    setPodatki({ ...podatki, [name]: value })
  }

  function obOddaji(e) {
    e.preventDefault()
    const noveNapake = preveriPodatke(podatki)
    setNapake(noveNapake)
    setUspeh(Object.keys(noveNapake).length === 0)
  }

  return (
    <div className="stran-obrazca">
      <h1>Prijava</h1>

      <form className="obrazec" onSubmit={obOddaji} noValidate>
        <VnosnoPolje
          oznaka="E-pošta"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={podatki.email}
          onChange={obSpremembi}
          napaka={napake.email}
        />
        <VnosnoPolje
          oznaka="Geslo"
          id="geslo"
          name="geslo"
          type="password"
          autoComplete="current-password"
          value={podatki.geslo}
          onChange={obSpremembi}
          napaka={napake.geslo}
        />
        <div className="obrazec__gumbi">
          <Gumb type="submit">Prijava</Gumb>
        </div>
      </form>

      {uspeh && <Sporocilo vrsta="uspeh">Prijava bo delovala po povezavi z bazo.</Sporocilo>}

      <p>
        Še nimaš računa? <Link to="/registracija">Registriraj se</Link>
      </p>
    </div>
  )
}

export default Prijava
