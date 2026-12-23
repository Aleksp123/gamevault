import { useEffect, useState } from 'react'
import { PodatkiContext } from '../data/PodatkiContext'
import { preberi, shrani } from '../data/shramba'
import { zgostiGeslo } from '../data/geslo'

function urediEposto(email) {
  return email.trim().toLowerCase()
}

// Hrani uporabnike in mnenja ter jih prek Contexta ponudi celotni aplikaciji.
// Uporabnik: { uporabniskoIme, email, geslo (zgoščeno), kosarica: [id], knjiznica: [id] }
// Mnenje: { idIgre, email, uporabniskoIme, zvezdice, besedilo, datum }
function PonudnikPodatkov({ children }) {
  const [uporabniki, setUporabniki] = useState(() => preberi('gamevault-uporabniki', []))
  const [prijavljenEmail, setPrijavljenEmail] = useState(() => preberi('gamevault-prijavljen', ''))
  const [mnenja, setMnenja] = useState(() => preberi('gamevault-mnenja', []))

  // Ob vsaki spremembi stanja ga zapišemo še v localStorage.
  useEffect(() => shrani('gamevault-uporabniki', uporabniki), [uporabniki])
  useEffect(() => shrani('gamevault-prijavljen', prijavljenEmail), [prijavljenEmail])
  useEffect(() => shrani('gamevault-mnenja', mnenja), [mnenja])

  // undefined, če ni nihče prijavljen
  const uporabnik = uporabniki.find((element) => element.email === prijavljenEmail)

  // Vrne true, če je registracija uspela, in false, če e-pošta že obstaja.
  async function registriraj(podatki) {
    const email = urediEposto(podatki.email)
    if (uporabniki.some((element) => element.email === email)) {
      return false
    }
    const novUporabnik = {
      uporabniskoIme: podatki.uporabniskoIme.trim(),
      email: email,
      geslo: await zgostiGeslo(email, podatki.geslo),
      kosarica: [],
      knjiznica: [],
    }
    setUporabniki([...uporabniki, novUporabnik])
    setPrijavljenEmail(email)
    return true
  }

  // Vrne true, če se e-pošta in geslo ujemata.
  async function prijavi(vnesenEmail, vnesenoGeslo) {
    const email = urediEposto(vnesenEmail)
    const geslo = await zgostiGeslo(email, vnesenoGeslo)
    const obstaja = uporabniki.some((element) => element.email === email && element.geslo === geslo)
    if (obstaja) {
      setPrijavljenEmail(email)
    }
    return obstaja
  }

  function odjavi() {
    setPrijavljenEmail('')
  }

  // Zamenja samo podatke prijavljenega uporabnika, ostali ostanejo enaki.
  function posodobiUporabnika(spremembe) {
    setUporabniki(
      uporabniki.map((element) =>
        element.email === prijavljenEmail ? { ...element, ...spremembe } : element,
      ),
    )
  }

  function dodajVKosarico(idIgre) {
    posodobiUporabnika({ kosarica: [...uporabnik.kosarica, idIgre] })
  }

  function odstraniIzKosarice(idIgre) {
    posodobiUporabnika({ kosarica: uporabnik.kosarica.filter((id) => id !== idIgre) })
  }

  // Navidezni nakup: igre dodamo v knjižnico in jih odstranimo iz košarice.
  function kupi(idjiIger) {
    posodobiUporabnika({
      knjiznica: [...uporabnik.knjiznica, ...idjiIger],
      kosarica: uporabnik.kosarica.filter((id) => !idjiIger.includes(id)),
    })
  }

  // Mnenja vseh razen mnenja prijavljenega uporabnika o tej igri.
  function mnenjaBrezMojega(idIgre) {
    return mnenja.filter(
      (mnenje) => !(mnenje.idIgre === idIgre && mnenje.email === uporabnik.email),
    )
  }

  // Vsak uporabnik ima o igri eno mnenje, zato novo zamenja prejšnje.
  function shraniMnenje(idIgre, zvezdice, besedilo) {
    const novoMnenje = {
      idIgre: idIgre,
      email: uporabnik.email,
      uporabniskoIme: uporabnik.uporabniskoIme,
      zvezdice: zvezdice,
      besedilo: besedilo.trim(),
      datum: new Date().toLocaleDateString('sl-SI'),
    }
    setMnenja([novoMnenje, ...mnenjaBrezMojega(idIgre)])
  }

  function izbrisiMnenje(idIgre) {
    setMnenja(mnenjaBrezMojega(idIgre))
  }

  const podatki = {
    uporabnik,
    mnenja,
    registriraj,
    prijavi,
    odjavi,
    dodajVKosarico,
    odstraniIzKosarice,
    kupi,
    shraniMnenje,
    izbrisiMnenje,
  }

  return <PodatkiContext value={podatki}>{children}</PodatkiContext>
}

export default PonudnikPodatkov
