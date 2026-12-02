import './FilterZanra.css'

// Spustni seznam za izbiro žanra. Prazna vrednost pomeni "Vsi žanri".
function FilterZanra({ zanri, izbran, onSpremeni }) {
  return (
    <div className="filter-zanra">
      <label className="filter-zanra__oznaka" htmlFor="filter-zanra">
        Žanr
      </label>
      <select
        className="filter-zanra__izbira"
        id="filter-zanra"
        value={izbran}
        onChange={(e) => onSpremeni(e.target.value)}
      >
        <option value="">Vsi žanri</option>
        {zanri.map((zanr) => (
          <option key={zanr} value={zanr}>
            {zanr}
          </option>
        ))}
      </select>
    </div>
  )
}

export default FilterZanra
