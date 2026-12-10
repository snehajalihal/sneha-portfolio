function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">
          <span className="status-dot"></span>
          OPEN TO ENTRY-LEVEL DATA ANALYST ROLES
        </p>

        <h1>
          Hi, I'm <span>Sneha J.</span>
          <br />
          Turning Data Into
          <br />
          <span>Meaningful Insights.</span>
        </h1>

        <p className="hero-description">
          Computer Science Engineering graduate with internship and
          project experience in data analysis, exploratory analysis,
          KPI reporting and interactive data visualization using
          Python, SQL, Excel and Power BI.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            Explore My Work →
          </a>

          <a href="/resume.pdf" className="btn-secondary" download>
            Download Resume ↓
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/snehajalihal"
             target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/sneha-jalihal-bbba7031a"
             target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>
        <div className="hero-card">
          <div className="card-orbit">✦</div>
          <div className="hero-initials">SJ</div>
          <p>DATA • CODE • INSIGHTS</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
