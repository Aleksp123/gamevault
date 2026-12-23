import './Gumb.css'

// Gumb z dvema vrstama: "primarni" (poudarjen) in "sekundarni" (obroba).
// Besedilo lahko podamo kot prop "besedilo" ali kot children.
// "oznaka" je neobvezno daljše besedilo za bralnik zaslona (aria-label).
function Gumb({
  besedilo,
  children,
  oznaka,
  vrsta = 'primarni',
  type = 'button',
  onClick,
  disabled = false,
}) {
  return (
    <button
      className={`gumb gumb--${vrsta}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={oznaka}
    >
      {children || besedilo}
    </button>
  )
}

export default Gumb
