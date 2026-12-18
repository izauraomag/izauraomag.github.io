import { useEffect } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { about, education, experience, recognitions, journey, profile, projects, skills } from './data'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

function Header() {
  const links = [
    ['Sobre', '/#sobre'],
    ['Projetos', '/#projetos'],
    ['Experiência', '/#experiencia'],
    ['Competências', '/#competencias'],
    ['Contato', '/#contato'],
  ]
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">{profile.name}</Link>
        <nav className="nav" aria-label="Principal">
          {links.map(([label, to]) => (
            <Link key={to} to={to}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">© {new Date().getFullYear()} {profile.name}</div>
    </footer>
  )
}

function Home() {
  return (
    <>
      <section className="hero container">
        <p className="eyebrow">{profile.title}</p>
        <h1>{profile.headline}</h1>
        <p className="lead">{profile.summary}</p>
        <div className="actions">
          <a className="btn primary" href="#contato">Entrar em contato</a>
          <a className="btn" href="#projetos">Ver projetos</a>
        </div>
      </section>

      <section id="projetos" className="container section">
        <h2>Projetos em destaque</h2>
        <div className="grid">
          {projects.map((p, i) => (
            <Link key={p.slug} to={`/projetos/${p.slug}`} className="card project-card">
              {p.images[0] && <img className="cover" src={p.images[0]} alt={p.name} />}
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.name}</h3>
              <p className="category">{p.category}</p>
              <ul className="highlights">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              <span className="more">Ver estudo de caso →</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="sobre" className="container section">
        <h2>Sobre mim</h2>
        <div className="about">
          <div>{about.map((t, i) => <p key={i}>{t}</p>)}</div>
          <ol className="journey">
            {journey.map((j) => (
              <li key={j.label}><strong>{j.label}</strong><span>{j.text}</span></li>
            ))}
          </ol>
        </div>
        <div className="grid" style={{ marginTop: '2rem' }}>
          <div className="card"><h3>Formação</h3><ul>{education.map((e) => <li key={e}>{e}</li>)}</ul></div>
          <div className="card"><h3>Reconhecimentos</h3><ul>{recognitions.map((r) => <li key={r}>{r}</li>)}</ul></div>
        </div>
      </section>

      <section id="experiencia" className="container section">
        <h2>Experiência profissional</h2>
        <ol className="timeline">
          {experience.map((e, i) => (
            <li key={i}>
              <div className="period">{e.period}</div>
              <h3>{e.role} · {e.company}</h3>
              {e.project && <p className="muted">Projeto: {e.project}</p>}
              <h4>Responsabilidades</h4>
              <ul>{e.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
              <h4>Resultados</h4>
              <ul>{e.results.map((r) => <li key={r}>{r}</li>)}</ul>
            </li>
          ))}
        </ol>
      </section>

      <section id="competencias" className="container section">
        <h2>Competências</h2>
        <div className="grid">
          {skills.map((s) => (
            <div key={s.group} className="card">
              <h3>{s.group}</h3>
              <div className="tags">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="container section contact">
        <h2>Contato</h2>
        <p className="lead">{profile.relocation}.</p>
        <ul className="contact-list">
          <li><strong>E-mail:</strong> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><strong>LinkedIn:</strong> <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin}</a></li>
          <li><strong>Localização:</strong> {profile.location}</li>
        </ul>
        <a className="btn primary" href={`mailto:${profile.email}`}>Enviar e-mail</a>
      </section>
    </>
  )
}

function ProjectPage() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <Navigate to="/" replace />
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const blocks: [string, string | string[]][] = [
    ['Contexto', p.context],
    ['Objetivo', p.objective],
    ['Meu papel', p.role],
    ['Desafios', p.challenges],
    ['Execução', p.execution],
    ['Resultados', p.results],
  ]
  return (
    <article className="container section case">
      <Link to="/#projetos" className="muted">← Todos os projetos</Link>
      <h1>{p.name}</h1>
      <p className="lead">{p.tagline}</p>
      <p className="category">{p.category}</p>
      {p.images.length > 0 && (
        <div className="gallery">{p.images.map((src) => <img key={src} src={src} alt={p.name} loading="lazy" />)}</div>
      )}
      {blocks.map(([title, body]) => (
        <section key={title}>
          <h2>{title}</h2>
          {Array.isArray(body) ? <ul>{body.map((b) => <li key={b}>{b}</li>)}</ul> : <p>{body}</p>}
        </section>
      ))}
      <Link to={`/projetos/${next.slug}`} className="btn">Próximo: {next.name} →</Link>
    </article>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos/:slug" element={<ProjectPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
