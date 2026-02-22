import "../styles/about_section.css"

function AboutSection() {
  return (
    <section id="quem-somos" className="about-section">
      <div className="about-container">
        
        <div className="about-image-wrapper">
          {/* Aqui você coloca sua imagem depois*/}
        </div>

        <div className="about-text">
          <span className="about-tag">Padrão Ouro de Qualidade</span>
          <h2>Cuidamos da sua tecnologia com excelência</h2>
          
          <p className="lead">
            Na <strong>Circuito Dourado</strong>, não apenas consertamos aparelhos; 
            restauramos sua conexão com o mundo. Especialistas em hardware e software 
            com foco total na experiência do cliente.
          </p>

          <div className="benefits-list">
            <div className="benefit-item">
              <span className="check">✓</span>
              <p>Assistência multimarcas (Apple, Samsung, Dell e mais)</p>
            </div>
            <div className="benefit-item">
              <span className="check">✓</span>
              <p>Suporte Remoto para otimização de software</p>
            </div>
            <div className="benefit-item">
              <span className="check">✓</span>
              <p>Logística via correios para todo o Brasil</p>
            </div>
          </div>

          <div className="banner-premium">
            <p>
              <strong>Atendimento Nacional:</strong> Se não puder vir até nós, 
              o padrão dourado vai até você via suporte remoto ou logística segura.
            </p>
          </div>

          <div className="about-buttons">
            <button className="btn-gold">Assinar Seguro Dourado</button>
            <button className="btn-dark">Falar com Consultor</button>
          </div>
        </div>

      </div>
    </section>
  )
}

export default AboutSection