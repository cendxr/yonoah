import { ArrowUpRight } from 'lucide-react'
import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { PROJECTS } from './content'

export default function Work() {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>

      <Nav current="work" />

      <main id="main">
        <section className="work" aria-labelledby="work-title">
          <h1 id="work-title" className="work-title">
            Work.
          </h1>
          <ul className="projects">
            {PROJECTS.map((project) => (
              <li key={project.name} className="project">
                <div className="project-shot">
                  <img src={project.image} alt={project.imageAlt} width={1800} height={1125} loading="lazy" />
                  {project.imageDark ? (
                    <img className="shot-dark" src={project.imageDark} alt="" width={1800} height={1125} loading="lazy" />
                  ) : null}
                </div>
                <div className="project-body">
                  <div className="project-head">
                    <h2 className="project-name">{project.name}</h2>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-role">{project.role}</p>
                  {project.link ? (
                    <a className="project-link" href={project.link.href} target="_blank" rel="noreferrer">
                      {project.link.label}
                      <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  )
}
