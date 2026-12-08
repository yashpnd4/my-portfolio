import React, { useEffect, useState, useMemo } from 'react'
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolio'

const CACHE_KEY = 'yp_github_repos_v1'

export default function Projects({ onNavigate }) {
  const [filter, setFilter] = useState('All')
  const [repos, setRepos] = useState([])
  const [loadingRepos, setLoadingRepos] = useState(false)

  useEffect(() => {
    const username = PROFILE.githubUsername
    if (!username) return

    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached) {
      try {
        setRepos(JSON.parse(cached))
        return
      } catch {
        // ignore invalid cache
      }
    }

    const controller = new AbortController()
    setLoadingRepos(true)

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
      signal: controller.signal
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (!Array.isArray(data)) return
        const mapped = data
          .filter((r) => !r.fork && r.name !== 'my-portfolio')
          .slice(0, 3)
          .map((r) => ({
            id: `gh-${r.id}`,
            title: r.name,
            category: 'GitHub',
            year: new Date(r.updated_at).getFullYear().toString(),
            status: r.language || 'Repo',
            description: r.description || 'Public repository from GitHub — exploring and building in the open.',
            tags: [r.language, r.stargazers_count > 0 ? `★ ${r.stargazers_count}` : null, 'GitHub'].filter(Boolean),
            repoUrl: r.html_url,
            liveUrl: r.homepage || ''
          }))
        setRepos(mapped)
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(mapped))
      })
      .catch(() => {
        // Offline or rate-limited: fallback silently to featured projects
      })
      .finally(() => setLoadingRepos(false))

    return () => controller.abort()
  }, [])

  const allProjects = useMemo(() => [...FEATURED_PROJECTS, ...repos], [repos])

  const categories = useMemo(() => {
    const unique = new Set(allProjects.map((p) => p.category))
    return ['All', ...unique]
  }, [allProjects])

  const visibleProjects = useMemo(() => {
    if (filter === 'All') return allProjects
    return allProjects.filter((p) => p.category === filter)
  }, [allProjects, filter])

  return (
    <div className="section-inner">
      <div className="section-head">
        <div>
          <h2 className="section-title">Projects &amp; Builds</h2>
          <p className="section-lead">
            Hands-on projects, shader experiments, and live GitHub repositories.
          </p>
        </div>

        <div className="filter-pills" role="tablist" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-pill ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-meta">
              <span>{project.category}</span>
              <span>{project.status} · {project.year}</span>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>

            <div className="project-tags">
              {project.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>

            <div className="project-actions">
              {project.sectionLink && (
                <button
                  type="button"
                  className="project-link-btn"
                  onClick={() => onNavigate(project.sectionLink)}
                >
                  Open Tool →
                </button>
              )}
              {project.liveUrl && (
                <a className="project-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
              )}
              {project.repoUrl && (
                <a className="project-link" href={project.repoUrl} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {loadingRepos && (
        <p className="subtle-note">Syncing latest public repositories from GitHub…</p>
      )}
    </div>
  )
}
