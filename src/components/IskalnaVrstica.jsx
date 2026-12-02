import VnosnoPolje from './VnosnoPolje'

// Iskalno polje za iskanje iger po nazivu.
// Vrednost hrani starš (stran), ta komponenta mu le sporoči novo besedilo.
function IskalnaVrstica({ vrednost, onSpremeni }) {
  return (
    <VnosnoPolje
      oznaka="Išči igro"
      id="iskanje"
      type="search"
      value={vrednost}
      onChange={(e) => onSpremeni(e.target.value)}
      placeholder="npr. Minecraft"
    />
  )
}

export default IskalnaVrstica
