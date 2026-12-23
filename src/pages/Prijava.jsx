import { useContext, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { PodatkiContext } from '../data/PodatkiContext'
import VnosnoPolje from '../components/VnosnoPolje'
import Gumb from '../components/Gumb'
import Sporocilo from '../components/Sporocilo'

// Preprost preizkus oblike e-pošte: nekaj@nekaj.nekaj (brez presledkov).
const vzorecEposte = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function preveriPodatke(podatki) {
  const napake = {}

  if (podatki.email.trim() === '') {
    napake.email = 'Vnesi e-poštni naslov.'
  } else if (!vzorecEposte.test(podatki.email.trim())) {
    napake.email = 'Vnesi veljaven e-poštni naslov.'
  }
  if (podatki.geslo === '') {
    napake.geslo = 'Vnesi geslo.'
  }

  return napake
}

function Prijava() {
  const { uporabnik, prijavi } = useContext(PodatkiContext)
  const { state } = useLocation()
  const [podatki, setPodatki] = useState({ email: '', geslo: '' })
  const [napake, setNapake] = useState({})
  const [neuspeh, setNeuspeh] = useState(false)

  // Prijavljen uporabnik obrazca ne potrebuje. Ko prijava uspe, ga to preusmeri
  // na stran, s katere je prišel (state.nazaj), sicer na domačo stran.
  if (uporabnik) {
    return <Navigate to={state?.nazaj ?? '/'} replace />
  }

  function obSpremembi(e) {
    const { name, value } = e.target
    setPodatki({ ...podatki, [name]: value })
  }

  async function obOddaji(e) {
    e.preventDefault()
    const noveNapake = preveriPodatke(podatki)
    setNapake(noveNapake)
    setNeuspeh(false)

    if (Object.keys(noveNapake).length === 0) {
      const uspelo = await prijavi(podatki.email, podatki.geslo)
      setNeuspeh(!uspelo)
    }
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

      {neuspeh && <Sporocilo vrsta="napaka">E-pošta ali geslo ni pravilno.</Sporocilo>}

      <p>
        Še nimaš računa? <Link to="/registracija" state={state}>
          Registriraj se
        </Link>
      </p>
    </div>
  )
}

export default Prijava
