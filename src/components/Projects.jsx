import { useState } from 'react'
import { ArrowRight, Code2, ExternalLink, Sparkles } from 'lucide-react'
import { projectCategories, projects } from '../data'
import Reveal from './Reveal'

function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(selectedCategory))

  const getCategoryCount = (category) =>
    category === 'All'
      ? projects.length
      : projects.filter((project) => project.categories.includes(category)).length

  return (
    <Reveal as="section" id="work" className="section">
      <div className="section__header">
        <div>
          <p className="section__eyebrow">Selected Work</p>
          <h2 className="section__title">Projects built across stacks</h2>
        </div>

        <div className="filter-pills" role="tablist" aria-label="Filter projects by role or stack">
          {projectCategories.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`filter-pill ${active ? 'filter-pill--active' : ''}`}
              >
                <span>{category}</span>
                <span className="filter-pill__count mono">{getCategoryCount(category)}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="projects">
        {filteredProjects.map((project) => {
          const hasGithub = Boolean(project.github && project.github !== '#')
          const hasDemo = Boolean(project.demo && project.demo !== '#')

          return (
            <article
              key={project.name}
              className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
            >
              <div className="project-card__top">
                <div className="project-card__head">
                  <h3>{project.name}</h3>
                  <span className="project-card__role">{project.role}</span>
                </div>
                {project.featured && (
                  <span className="project-badge mono">
                    <Sparkles size={12} strokeWidth={2.2} />
                    Flagship AI Build
                  </span>
                )}
              </div>

              <p className="project-card__desc">{project.desc}</p>

              {project.architecture && (
                <div className="arch-strip" aria-label="System architecture flow">
                  {project.architecture.map((node, idx) => (
                    <span key={node} className="arch-strip__item">
                      <span className="arch-node mono">{node}</span>
                      {idx < project.architecture.length - 1 && (
                        <ArrowRight size={13} className="arch-arrow" aria-hidden="true" />
                      )}
                    </span>
                  ))}
                </div>
              )}

              <ul className="project-card__bullets">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="tags">
                {project.stack.map((tech) => (
                  <span key={tech} className="tag tag--mono">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-card__links">
                {hasGithub && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                    <Code2 size={15} strokeWidth={2} /> View Source on GitHub
                  </a>
                )}
                {hasDemo && (
                  <a href={project.demo} target="_blank" rel="noreferrer" className="project-link">
                    <ExternalLink size={15} strokeWidth={2} /> Live Demo
                  </a>
                )}
                {!hasGithub && !hasDemo && (
                  <span className="project-link project-link--muted">
                    Source private / available on request
                  </span>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </Reveal>
  )
}

export default Projects
