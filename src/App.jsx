const projects = [
  {
    title: 'Aura Commerce',
    role: 'Brand + Web Design',
    summary: 'Built a conversion-focused storefront with refined interactions and crisp editorial visuals.',
  },
  {
    title: 'NOVA Studio',
    role: 'Creative Direction',
    summary: 'Crafted a premium digital identity and a modular website system for rapid campaign launches.',
  },
  {
    title: 'Horizon App',
    role: 'Product Design',
    summary: 'Designed a clean product experience that balances functional clarity with visual storytelling.',
  },
]

export default function App() {
  return (
    <div className="page">
      <header className="topbar">
        <a className="logo" href="#">JAYDEN</a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">PORTFOLIO 2026</p>
          <h1>
            Designing digital
            <br />
            experiences with
            <br />
            purpose.
          </h1>
          <p className="intro">
            I&apos;m Jayden — a multidisciplinary designer focused on product, brand,
            and web experiences for ambitious teams.
          </p>
          <a className="cta" href="#work">View selected work</a>
        </section>

        <section className="about" id="about">
          <p>
            I help startups and brands translate ideas into cohesive visual systems,
            thoughtful interfaces, and websites that feel alive.
          </p>
        </section>

        <section className="work" id="work">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div>
                <h2>{project.title}</h2>
                <p className="role">{project.role}</p>
              </div>
              <p>{project.summary}</p>
            </article>
          ))}
        </section>

        <section className="contact" id="contact">
          <p>Available for freelance and full-time opportunities.</p>
          <a href="mailto:jayden@example.com">jayden@example.com</a>
        </section>
      </main>
    </div>
  )
}
