import { useState } from 'react'
import { useParams } from 'react-router'
import { igre, zanri } from '../data/igre'
import VnosnoPolje from '../components/VnosnoPolje'
import IzbirnoPolje from '../components/IzbirnoPolje'
import Gumb from '../components/Gumb'
import GumbPovezava from '../components/GumbPovezava'
import Sporocilo from '../components/Sporocilo'
import './ObrazecIgre.css'

const vsePlatforme = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch']
const trenutnoLeto = new Date().getFullYear()

// Začetno stanje za novo igro. Vsa polja so nizi (tudi števila),
// ker vnosna polja vedno vračajo besedilo. Platforme so seznam.
const prazenObrazec = {
  naziv: '',
  opis: '',
  zanr: '',
  platforme: [],
  cena: '',
  ocena: '',
  razvijalec: '',
  leto: '',
  slika: '',
}

// Pretvori igro iz podatkov v obliko za obrazec (števila v nize).
function podatkiIzIgre(igra) {
  return {
    naziv: igra.naziv,
    opis: igra.opis,
    zanr: igra.zanr,
    platforme: igra.platforme,
    cena: String(igra.cena),
    ocena: String(igra.ocena),
    razvijalec: igra.razvijalec,
    leto: String(igra.leto),
    slika: igra.slika,
  }
}

function jeStevilo(besedilo) {
  return besedilo.trim() !== '' && !Number.isNaN(Number(besedilo))
}

// Preveri podatke in vrne objekt z napakami, npr. { naziv: 'Vnesi naziv igre.' }.
// Prazen objekt pomeni, da je vse v redu.
function preveriPodatke(podatki) {
  const napake = {}

  if (podatki.naziv.trim() === '') {
    napake.naziv = 'Vnesi naziv igre.'
  }
  if (podatki.opis.trim() === '') {
    napake.opis = 'Vnesi opis igre.'
  }
  if (podatki.zanr === '') {
    napake.zanr = 'Izberi žanr.'
  }
  if (podatki.platforme.length === 0) {
    napake.platforme = 'Izberi vsaj eno platformo.'
  }
  if (!jeStevilo(podatki.cena)) {
    napake.cena = 'Vnesi ceno (0 za brezplačno igro).'
  } else if (Number(podatki.cena) < 0) {
    napake.cena = 'Cena ne sme biti negativna.'
  }
  if (!jeStevilo(podatki.ocena) || Number(podatki.ocena) < 0 || Number(podatki.ocena) > 5) {
    napake.ocena = 'Ocena mora biti med 0 in 5.'
  }
  const leto = Number(podatki.leto)
  if (!jeStevilo(podatki.leto) || !Number.isInteger(leto) || leto < 1970 || leto > trenutnoLeto) {
    napake.leto = `Leto mora biti med 1970 in ${trenutnoLeto}.`
  }

  return napake
}

// Ista komponenta služi za dodajanje (/igre/nova) in urejanje (/igre/:id/uredi).
function ObrazecIgre() {
  const { id } = useParams()
  const urejanje = id !== undefined
  const igra = urejanje ? igre.find((element) => element.id === Number(id)) : undefined

  // Celotno stanje obrazca je v enem objektu.
  const [podatki, setPodatki] = useState(igra ? podatkiIzIgre(igra) : prazenObrazec)
  const [napake, setNapake] = useState({})
  const [uspeh, setUspeh] = useState(false)

  if (urejanje && !igra) {
    return (
      <div className="stran-obrazca">
        <h1>Igra ne obstaja</h1>
        <p>Igre s tem id-jem ni v katalogu, zato je ni mogoče urejati.</p>
        <div>
          <GumbPovezava to="/igre">Nazaj na seznam</GumbPovezava>
        </div>
      </div>
    )
  }

  // Skupna funkcija za vsa besedilna polja: ime polja (name) pove,
  // katero lastnost objekta posodobimo. Ostale lastnosti skopiramo (...podatki).
  function obSpremembi(e) {
    const { name, value } = e.target
    setPodatki({ ...podatki, [name]: value })
  }

  // Checkbox doda platformo v seznam ali jo odstrani iz njega.
  function obSpremembiPlatforme(e) {
    const { value, checked } = e.target
    const novePlatforme = checked
      ? [...podatki.platforme, value]
      : podatki.platforme.filter((platforma) => platforma !== value)
    setPodatki({ ...podatki, platforme: novePlatforme })
  }

  function obOddaji(e) {
    e.preventDefault() // brskalnik naj ne pošlje obrazca in ne osveži strani
    const noveNapake = preveriPodatke(podatki)
    setNapake(noveNapake)
    setUspeh(Object.keys(noveNapake).length === 0)
  }

  const imaNapake = Object.keys(napake).length > 0

  return (
    <div className="stran-obrazca">
      <h1>{urejanje ? 'Uredi igro' : 'Dodaj novo igro'}</h1>

      <form className="obrazec" onSubmit={obOddaji} noValidate>
        <VnosnoPolje
          oznaka="Naziv"
          id="naziv"
          name="naziv"
          value={podatki.naziv}
          onChange={obSpremembi}
          napaka={napake.naziv}
        />
        <VnosnoPolje
          oznaka="Opis"
          id="opis"
          name="opis"
          type="textarea"
          value={podatki.opis}
          onChange={obSpremembi}
          napaka={napake.opis}
        />
        <IzbirnoPolje
          oznaka="Žanr"
          id="zanr"
          name="zanr"
          value={podatki.zanr}
          onChange={obSpremembi}
          moznosti={zanri}
          napaka={napake.zanr}
        />

        <fieldset
          className="obrazec-igre__platforme"
          aria-describedby={napake.platforme ? 'platforme-napaka' : undefined}
        >
          <legend className="obrazec-igre__legenda">Platforme</legend>
          {vsePlatforme.map((platforma) => (
            <label className="obrazec-igre__izbira" key={platforma}>
              <input
                type="checkbox"
                name="platforme"
                value={platforma}
                checked={podatki.platforme.includes(platforma)}
                onChange={obSpremembiPlatforme}
              />
              {platforma}
            </label>
          ))}
        </fieldset>
        <p className="vnosno-polje__napaka" id="platforme-napaka">
          {napake.platforme}
        </p>

        <VnosnoPolje
          oznaka="Cena (€)"
          id="cena"
          name="cena"
          type="number"
          step="0.01"
          value={podatki.cena}
          onChange={obSpremembi}
          napaka={napake.cena}
        />
        <VnosnoPolje
          oznaka="Ocena (0–5)"
          id="ocena"
          name="ocena"
          type="number"
          step="0.1"
          value={podatki.ocena}
          onChange={obSpremembi}
          napaka={napake.ocena}
        />
        <VnosnoPolje
          oznaka="Razvijalec"
          id="razvijalec"
          name="razvijalec"
          value={podatki.razvijalec}
          onChange={obSpremembi}
        />
        <VnosnoPolje
          oznaka="Leto izida"
          id="leto"
          name="leto"
          type="number"
          value={podatki.leto}
          onChange={obSpremembi}
          napaka={napake.leto}
        />
        <VnosnoPolje
          oznaka="URL slike"
          id="slika"
          name="slika"
          type="url"
          value={podatki.slika}
          onChange={obSpremembi}
          placeholder="/igre/ime-igre.svg"
        />

        <div className="obrazec__gumbi">
          <Gumb type="submit">Shrani</Gumb>
          <GumbPovezava to={urejanje ? `/igre/${id}` : '/igre'} vrsta="sekundarni">
            Prekliči
          </GumbPovezava>
        </div>
      </form>

      {imaNapake && <Sporocilo vrsta="napaka">Obrazec vsebuje napake. Popravi označena polja.</Sporocilo>}
      {uspeh && (
        <Sporocilo vrsta="uspeh">
          Igra je pripravljena za shranjevanje (shranjevanje bo delovalo po povezavi z bazo).
        </Sporocilo>
      )}
    </div>
  )
}

export default ObrazecIgre
