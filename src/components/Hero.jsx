import './Hero.css'

// Velik uvodni del strani. V children podamo gumbe.
function Hero({ naslov, podnaslov, children }) {
  return (
    <section className="hero">
      <h1 className="hero__naslov">{naslov}</h1>
      <p className="hero__podnaslov">{podnaslov}</p>
      <div className="hero__gumbi">{children}</div>
    </section>
  )
}

export default Hero
