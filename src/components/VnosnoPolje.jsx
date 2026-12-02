import './VnosnoPolje.css'

// Vnosno polje z oznako (label) in prostorom za sporočilo o napaki.
// Oznaka je s poljem povezana prek htmlFor in id.
function VnosnoPolje({ oznaka, id, type = 'text', value, onChange, placeholder, napaka }) {
  const idNapake = `${id}-napaka`

  return (
    <div className="vnosno-polje">
      <label className="vnosno-polje__oznaka" htmlFor={id}>
        {oznaka}
      </label>
      <input
        className={napaka ? 'vnosno-polje__vnos vnosno-polje__vnos--napaka' : 'vnosno-polje__vnos'}
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={napaka ? true : undefined}
        aria-describedby={napaka ? idNapake : undefined}
      />
      <p className="vnosno-polje__napaka" id={idNapake}>
        {napaka}
      </p>
    </div>
  )
}

export default VnosnoPolje
