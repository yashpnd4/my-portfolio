import React from 'react'
import { REFLECTIONS } from '../data/portfolio'

export default function Reflections() {
  return (
    <>
      <h2 className="section-title">Reflections</h2>
      <p className="section-lead">Short notes on what building these projects is teaching me.</p>

      <div className="card-grid reflection-grid">
        {REFLECTIONS.map((post) => (
          <article key={post.title} className="glass-card reflection-card reveal-right">
            <div className="reflection-card__meta">
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.read} read</span>
            </div>
            <h3 className="glass-card__title">{post.title}</h3>
            <p className="glass-card__desc">{post.excerpt}</p>
            <div className="project-tags reflection-card__tags">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
