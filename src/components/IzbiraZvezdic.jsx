import './IzbiraZvezdic.css'

const moznosti = [1, 2, 3, 4, 5]

// Pet izbirnih gumbov (radio), prikazanih kot zvezdice.
// Ker so to pravi <input>, delujejo tudi s tipkovnico (puščice levo/desno).
function IzbiraZvezdic({ vrednost, onSpremeni, napaka }) {
  return (
    <div>
      <fieldset
        className="izbira-zvezdic"
        aria-describedby={napaka ? 'zvezdice-napaka' : undefined}
      >
        <legend className="izbira-zvezdic__legenda">Tvoja ocena</legend>
        {moznosti.map((stevilo) => (
          <label className="izbira-zvezdic__moznost" key={stevilo}>
            <input
              className="izbira-zvezdic__vnos"
              type="radio"
              name="zvezdice"
              value={stevilo}
              checked={vrednost === stevilo}
              onChange={() => onSpremeni(stevilo)}
              aria-label={`Ocena ${stevilo} od 5`}
            />
            <span
              className={
                stevilo <= vrednost
                  ? 'izbira-zvezdic__zvezdica izbira-zvezdic__zvezdica--polna'
                  : 'izbira-zvezdic__zvezdica'
              }
              aria-hidden="true"
            >
              ★
            </span>
          </label>
        ))}
      </fieldset>
      <p className="vnosno-polje__napaka" id="zvezdice-napaka">
        {napaka}
      </p>
    </div>
  )
}

export default IzbiraZvezdic
