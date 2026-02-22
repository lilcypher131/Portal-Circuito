import "../styles/Hero.css"

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Bem-vindo à <br />
          <span>
            Circuito <span className="dourado">Dourado</span>
          </span>
        </h1>

        <p>
          Estratégias, posicionamento e estrutura para negócios que querem se
          tornar referência.
        </p>

        <button className="hero-btn">Saiba mais</button>
      </div>

      <div className="hero-image">
        {/* Aqui você coloca sua imagem depois, pode ser um SVG de circuito que brilha de vez em quando, saindo do lado direito*/}
      </div>
    </section>
  )
}

export default Hero