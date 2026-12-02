import './Gumb.css'

// Gumb z dvema vrstama: "primarni" (poudarjen) in "sekundarni" (obroba).
// Besedilo lahko podamo kot prop "besedilo" ali kot children.
function Gumb({ besedilo, children, vrsta = 'primarni', type = 'button', onClick, disabled = false }) {
  return (
    <button
      className={`gumb gumb--${vrsta}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {children || besedilo}
    </button>
  )
}

export default Gumb
