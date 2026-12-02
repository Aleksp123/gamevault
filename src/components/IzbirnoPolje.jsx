// Uporablja enak slog kot VnosnoPolje (iste CSS razrede).
import './VnosnoPolje.css'

// Spustni seznam (<select>) z oznako in prostorom za napako.
// Prva možnost je prazna ("Izberi ..."), da uporabnik mora sam izbrati vrednost.
function IzbirnoPolje({ oznaka, id, name, value, onChange, moznosti, napaka }) {
  const idNapake = `${id}-napaka`

  return (
    <div className="vnosno-polje">
      <label className="vnosno-polje__oznaka" htmlFor={id}>
        {oznaka}
      </label>
      <select
        className={napaka ? 'vnosno-polje__vnos vnosno-polje__vnos--napaka' : 'vnosno-polje__vnos'}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={napaka ? true : undefined}
        aria-describedby={napaka ? idNapake : undefined}
      >
        <option value="">Izberi …</option>
        {moznosti.map((moznost) => (
          <option key={moznost} value={moznost}>
            {moznost}
          </option>
        ))}
      </select>
      <p className="vnosno-polje__napaka" id={idNapake}>
        {napaka}
      </p>
    </div>
  )
}

export default IzbirnoPolje
