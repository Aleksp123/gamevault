import { useState } from 'react'
import { Link } from 'react-router'
import VnosnoPolje from '../components/VnosnoPolje'
import Gumb from '../components/Gumb'
import Sporocilo from '../components/Sporocilo'

// Preprost preizkus oblike e-pošte: nekaj@nekaj.nekaj (brez presledkov).
const vzorecEposte = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function preveriPodatke(podatki) {
  const napake = {}

  if (podatki.uporabniskoIme.trim() === '') {
    napake.uporabniskoIme = 'Vnesi uporabniško ime.'
  }
  if (podatki.email.trim() === '') {
    napake.email = 'Vnesi e-poštni naslov.'
  } else if (!vzorecEposte.test(podatki.email)) {
    napake.email = 'Vnesi veljaven e-poštni naslov.'
  }
  if (podatki.geslo === '') {
    napake.geslo = 'Vnesi geslo.'
  } else if (podatki.geslo.length < 8) {
    napake.geslo = 'Geslo mora imeti vsaj 8 znakov.'
  }
  if (podatki.ponoviGeslo === '') {
    napake.ponoviGeslo = 'Ponovi geslo.'
  } else if (podatki.ponoviGeslo !== podatki.geslo) {
    napake.ponoviGeslo = 'Gesli se ne ujemata.'
  }

  return napake
}

function Registracija() {
  const [podatki, setPodatki] = useState({
    uporabniskoIme: '',
    email: '',
    geslo: '',
    ponoviGeslo: '',
  })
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
      <h1>Registracija</h1>

      <form className="obrazec" onSubmit={obOddaji} noValidate>
        <VnosnoPolje
          oznaka="Uporabniško ime"
          id="uporabniskoIme"
          name="uporabniskoIme"
          autoComplete="username"
          value={podatki.uporabniskoIme}
          onChange={obSpremembi}
          napaka={napake.uporabniskoIme}
        />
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
          autoComplete="new-password"
          value={podatki.geslo}
          onChange={obSpremembi}
          napaka={napake.geslo}
        />
        <VnosnoPolje
          oznaka="Ponovi geslo"
          id="ponoviGeslo"
          name="ponoviGeslo"
          type="password"
          autoComplete="new-password"
          value={podatki.ponoviGeslo}
          onChange={obSpremembi}
          napaka={napake.ponoviGeslo}
        />
        <div className="obrazec__gumbi">
          <Gumb type="submit">Registracija</Gumb>
        </div>
      </form>

      {uspeh && <Sporocilo vrsta="uspeh">Registracija bo delovala po povezavi z bazo.</Sporocilo>}

      <p>
        Že imaš račun? <Link to="/prijava">Prijavi se</Link>
      </p>
    </div>
  )
}

export default Registracija
