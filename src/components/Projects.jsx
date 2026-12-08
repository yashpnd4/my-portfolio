import React, { useEffect, useState, useMemo } from 'react'
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolio'

const CACHE_KEY = 'yp_github_repos_v1'

export default function Projects({ onNavigate }) {
  const [repos, setRepos] = useState([])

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
            description: r.description || 'Public GitHub repository — building and learning in public.',
            tags: [r.language, r.stargazers_count > 0 ? `★ ${r.stargazers_count}` : null, 'GitHub'].filter(Boolean),
            repoUrl: r.html_url,
            liveUrl: r.homepage || ''
          }))
        setRepos(mapped)
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(mapped))
      })
      .catch(() => {
        // fallback cleanly to featured projects
      })

    return () => controller.abort()
  }, [])

  const projects = useMemo(() => [...FEATURED_PROJECTS, ...repos].slice(0, 6), [repos])

  return (
    <>
      <h2 className="section-title">My Projects</h2>
      <p className="section-lead">3D web experiments, interactive tools, and live GitHub repositories.</p>

      <div className="project-grid">
        {projects.map((p) => (
          <div key={p.id} className="project-card">
            <div className="project-meta">
              <span>{p.category}</span>
              <span>{p.year}</span>
            </div>
            <div className="project-title">{p.title}</div>
            <div className="project-desc">{p.description}</div>
            <div className="project-tags">
              {p.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <div className="project-links">
              {p.sectionLink && (
                <button
                  type="button"
                  className="project-link project-link--btn"
                  onClick={() => onNavigate('testimonials')}
                >
                  Open Mind Map →
                </button>
              )}
              {p.liveUrl && (
                <a className="project-link" href={p.liveUrl} target="_blank" rel="noreferrer">
                  Live Demo ↗
                </a>
              )}
              {p.repoUrl && (
                <a className="project-link" href={p.repoUrl} target="_blank" rel="noreferrer">
                  View Code ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
