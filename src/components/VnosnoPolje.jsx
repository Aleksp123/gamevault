import './VnosnoPolje.css'

// Vnosno polje z oznako (label) in prostorom za sporočilo o napaki.
// Oznaka je s poljem povezana prek htmlFor in id.
// Pri type="textarea" se namesto <input> izriše večvrstično polje <textarea>.
function VnosnoPolje({
  oznaka,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  napaka,
  autoComplete,
  step,
}) {
  const idNapake = `${id}-napaka`

  // Lastnosti, ki so enake za <input> in <textarea>
  const lastnosti = {
    className: napaka ? 'vnosno-polje__vnos vnosno-polje__vnos--napaka' : 'vnosno-polje__vnos',
    id: id,
    name: name,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    autoComplete: autoComplete,
    'aria-invalid': napaka ? true : undefined,
    'aria-describedby': napaka ? idNapake : undefined,
  }

  return (
    <div className="vnosno-polje">
      <label className="vnosno-polje__oznaka" htmlFor={id}>
        {oznaka}
      </label>
      {type === 'textarea' ? (
        <textarea {...lastnosti} rows={4} />
      ) : (
        <input {...lastnosti} type={type} step={step} />
      )}
      <p className="vnosno-polje__napaka" id={idNapake}>
        {napaka}
      </p>
    </div>
  )
}

export default VnosnoPolje
