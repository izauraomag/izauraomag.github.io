import { useEffect } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { LangProvider, useLang } from './i18n'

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

function RevealManager() {
  const { pathname } = useLocation()
  const { lang } = useLang()
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname, lang])
  return null
}

const pad = (n: number) => String(n).padStart(2, '0')
const cats = (c: string) => c.split('|').map((s) => s.trim())

function Header() {
  const { c: { profile }, t, lang, setLang } = useLang()
  return (
    <header className="header">
      <Link to="/" className="brand">{profile.name}</Link>
      <nav className="nav" aria-label={t.navLabel}>
        {t.nav.map(([label, to]) => (
          <Link key={to} to={to}>{label}</Link>
        ))}
        <div className="lang-switch" role="group" aria-label="Language">
          {([['pt', '🇧🇷', 'PT'], ['en', '🇺🇸', 'EN']] as const).map(([code, flag, label]) => (
            <button key={code} type="button" className={lang === code ? 'on' : ''} aria-pressed={lang === code} lang={code} onClick={() => setLang(code)}>
              <span aria-hidden="true">{flag}</span> {label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}

function Footer() {
  const { c: { profile }, t } = useLang()
  return (
    <footer className="footer" id="contato">
      <div className="footer-top">
        <p className="serif big-note">
          {profile.relocation}. <em>{t.letsTalk}</em>
        </p>
        <ul className="contact-list">
          <li><span>{t.email}</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/izauramag</a></li>
          <li><span>{t.location}</span>{profile.location}</li>
        </ul>
      </div>
      <div className="giant" aria-hidden="true">Izaura Magalhães</div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.title}</span>
      </div>
    </footer>
  )
}

function Home() {
  const { c: { about, education, experience, recognitions, journey, profile, projects, skills }, t } = useLang()
  return (
    <>
      <section className="hero">
        <div className="hero-meta">
          <span>{profile.positioning}</span>
          <span>{profile.location} · {t.available}</span>
        </div>
        <h1 className="giant-name">
          Izaura <em className="serif">Magalhães</em>
        </h1>
        <div className="hero-bottom">
          <p className="hero-statement">{profile.headline}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions">
            <a className="link-red serif" href="#contato">{t.contactCta}</a>
            <a className="link-line" href="#projetos">{t.seeProjects}</a>
          </div>
        </div>
      </section>

      <section id="sobre" className="block">
        <div className="block-head" data-reveal>
          <h2>{t.about[0]}<em className="serif">{t.about[1]}</em></h2>
          <span className="index">/01</span>
        </div>
        <div className="story">
          <div className="story-text" data-reveal>
            <figure className="portrait">
              <img src="/izaura-bw.jpg" alt="Izaura Magalhães" />
            </figure>
            {about.map((t, i) => <p key={i} className={i === 0 ? 'lead' : ''}>{t}</p>)}
          </div>
          <div className="story-side">
          <ol className="chapters">
            {journey.map((j, i) => (
              <li key={j.label} data-reveal>
                <span className="chap-num serif">{pad(i + 1)}</span>
                <div>
                  <strong>{j.label}</strong>
                  <p>{j.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="facts" data-reveal>
            <div>
              <h3 className="label">{t.education}</h3>
              <ul>{education.map((e) => <li key={e}>{e}</li>)}</ul>
            </div>
            <div>
              <h3 className="label">{t.recognitions}</h3>
              <ul>{recognitions.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="block">
        <div className="block-head" data-reveal>
          <h2>{t.projects[0]}<em className="serif">{t.projects[1]}</em></h2>
          <span className="index">/{pad(projects.length)}</span>
        </div>
        <div className="project-grid">
          {projects.map((p, i) => (
            <Link key={p.slug} to={`/projetos/${p.slug}`} className="pcard" data-reveal>
              <div className="pcard-img">
                {p.images[0] && <img src={p.images[0]} alt={p.name} loading="lazy" />}
                <span className="pcard-num">{pad(i + 1)}</span>
              </div>
              <div className="pcard-title">
                <h3>{p.name}</h3>
                <span className="arrow">↗</span>
              </div>
              <p className="pcard-cats serif">{cats(p.category).join(', ')}</p>
              <ul className="pcard-points">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </Link>
          ))}
        </div>
      </section>

      <section id="experiencia" className="block">
        <div className="block-head" data-reveal>
          <h2>{t.experience[0]}<em className="serif">{t.experience[1]}</em></h2>
          <span className="index">/{pad(experience.length)}</span>
        </div>
        <ol className="timeline">
          {experience.map((e, i) => {
            const proj = projects.find((p) => p.name === e.project)
            return (
              <li key={i} className="trow" data-reveal>
                <div className="tperiod serif">{e.period}</div>
                <div className="tmain">
                  <h3>{e.role}</h3>
                  <p className="tcompany">{e.company}</p>
                </div>
                <div className="tdetail">
                  {proj && <Link className="link-line" to={`/projetos/${proj.slug}`}>{t.seeCase} {proj.name} →</Link>}
                </div>
              </li>
            )
          })}
        </ol>
        <div className="exp-links" data-reveal>
          <a className="link-line" href={profile.linkedin} target="_blank" rel="noreferrer">{t.linkedin}</a>
          <a className="link-line" href={t.resumeFile} target="_blank" rel="noreferrer">{t.resume}</a>
        </div>
      </section>

      <section id="competencias" className="block">
        <div className="block-head" data-reveal>
          <h2>{t.skills[0]}<em className="serif">{t.skills[1]}</em></h2>
        </div>
        <div className="skills" data-reveal>
          {skills.map((s) => (
            <p key={s.group} className="skill-group">
              <span className="skill-name">{s.group}<sup>{s.items.length}</sup></span>
              <span className="skill-items">{s.items.join(' / ')}</span>
            </p>
          ))}
        </div>
      </section>
    </>
  )
}

function ProjectPage() {
  const { c: { projects }, t } = useLang()
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) return <Navigate to="/" replace />
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  const bodies: (string | string[])[] = [p.context, p.objective, p.role, p.challenges, p.execution, p.results]
  const blocks: [string, string | string[]][] = t.blocks.map((title, i) => [title, bodies[i]])
  const [cover, ...rest] = p.images
  return (
    <article className="case">
      <Link to="/#projetos" className="back">{t.back}</Link>
      <div className="case-head">
        <span className="index">/{pad(index + 1)}</span>
        <h1>{p.name}</h1>
        <p className="case-tagline serif">{p.tagline}</p>
        <p className="case-cats">{cats(p.category).join(' · ')}</p>
      </div>
      <dl className="case-facts">
        {p.facts.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
      {cover && <img className="case-cover" src={cover} alt={p.name} />}
      <div className="case-body">
        {blocks.map(([title, body], i) => (
          <section key={title} className="case-block" data-reveal>
            <h2 className="label"><span className="serif">{pad(i + 1)}</span> {title}</h2>
            <div>
              {Array.isArray(body) ? <ul>{body.map((b) => <li key={b}>{b}</li>)}</ul> : <p>{body}</p>}
            </div>
          </section>
        ))}
      </div>
      {p.link && (
        <a className="link-line case-link" href={p.link.url} target="_blank" rel="noreferrer">{p.link.label} ↗</a>
      )}
      {rest.length > 0 && (
        <div className="case-gallery">
          {rest.map((src) => <img key={src} src={src} alt={p.name} loading="lazy" data-reveal />)}
        </div>
      )}
      <Link to={`/projetos/${next.slug}`} className="next">
        <span className="label">{t.next}</span>
        <span className="next-name">{next.name} <span className="arrow">↗</span></span>
      </Link>
    </article>
  )
}

export default function App() {
  return (
    <LangProvider>
    <BrowserRouter>
      <ScrollManager />
      <RevealManager />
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
    </LangProvider>
  )
}
