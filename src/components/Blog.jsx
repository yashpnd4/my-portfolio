import React from 'react'
import { BLOG_POSTS } from '../data/portfolio'

export default function Blog() {
  return (
    <>
      <h2 className="section-title">Notes &amp; Writings</h2>
      <p className="section-lead">Thoughts on learning, code, and building in public.</p>

      <div className="blog-grid">
        {BLOG_POSTS.map((p) => (
          <div key={p.id} className="blog-card glass-card reveal-left">
            <div className="blog-meta">
              <span className="blog-date">{p.date}</span>
              <span className="blog-read">{p.read}</span>
            </div>
            <div className="blog-title">{p.title}</div>
            <div className="blog-excerpt">{p.excerpt}</div>
            <div className="blog-tags">
              {p.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <a href={p.url} target="_blank" rel="noreferrer" className="blog-link">
              Read more <span aria-hidden>→</span>
            </a>
          </div>
        ))}
      </div>
    </>
  )
}
