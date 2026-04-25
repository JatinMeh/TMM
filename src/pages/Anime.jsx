import React, { useState, useEffect } from 'react'
import Section from '../components/Section'
import styles from './BrowsePage.module.css'

const ANILIST = 'https://graphql.anilist.co'

async function fetchAnime(sort = 'TRENDING_DESC', page = 1) {
  const query = `
    query ($page: Int, $sort: [MediaSort]) {
      Page(page: $page, perPage: 24) {
        media(type: ANIME, sort: $sort, status_in: [RELEASING, FINISHED]) {
          id title { romaji english } coverImage { large } averageScore episodes status
        }
      }
    }
  `
  try {
    const res = await fetch(ANILIST, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { page, sort: [sort] } }),
    })
    const json = await res.json()
    return (json?.data?.Page?.media || []).map(m => ({
      id: m.id,
      title: m.title.english || m.title.romaji,
      name: m.title.english || m.title.romaji,
      poster_path: null,
      vote_average: m.averageScore ? m.averageScore / 10 : null,
      episodes: m.episodes,
      _coverImage: m.coverImage?.large,
    }))
  } catch (e) {
    console.error('AniList error:', e)
    return []
  }
}

const CATEGORIES = [
  { label: 'Trending', sort: 'TRENDING_DESC' },
  { label: 'Popular', sort: 'POPULARITY_DESC' },
  { label: 'Top Rated', sort: 'SCORE_DESC' },
]

// Custom card for anime (uses AniList cover images)
function AnimeCard({ item, onPlay }) {
  return (
    <div
      style={{
        cursor: 'pointer', position: 'relative', borderRadius: '10px',
        overflow: 'hidden', background: 'var(--c2)', aspectRatio: '2/3',
        transition: 'transform .25s ease, box-shadow .25s ease',
      }}
      onClick={() => onPlay(item, 'anime')}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-7px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 24px 48px rgba(0,0,0,.55)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
    >
      {item._coverImage
        ? <img src={item._coverImage} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <div style={{ width: '100%', height: '100%', background: 'var(--c3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🎌</div>
      }
      <span style={{
        position: 'absolute', top: '.55rem', left: '.55rem',
        background: 'rgba(10,10,15,.85)', border: '1px solid rgba(255,255,255,.1)',
        borderRadius: '4px', padding: '.2rem .5rem', fontSize: '.6rem', fontWeight: 700,
        textTransform: 'uppercase', letterSpacing: '.8px', color: 'var(--acc)',
      }}>Anime</span>
    </div>
  )
}

export default function Anime({ onPlay }) {
  const [category, setCategory] = useState(CATEGORIES[0])
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    setLoading(true)
    setPage(1)
    fetchAnime(category.sort, 1).then(data => {
      setItems(data)
      setLoading(false)
    })
  }, [category])

  const loadMore = () => {
    const next = page + 1
    fetchAnime(category.sort, next).then(data => {
      setItems(prev => [...prev, ...data])
      setPage(next)
    })
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Anime</h1>
          <div className={styles.tabs}>
            {CATEGORIES.map(c => (
              <button
                key={c.label}
                className={`${styles.tab} ${category.label === c.label ? styles.tabActive : ''}`}
                onClick={() => setCategory(c)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(155px,1fr))', gap: '1.2rem', marginTop: '1rem' }}>
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} style={{ aspectRatio: '2/3', borderRadius: '10px', background: 'var(--c3)', animation: 'pulse 1.6s ease-in-out infinite' }} />
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(155px,1fr))', gap: '1.2rem', marginTop: '1rem' }}>
            {items.map(item => (
              <AnimeCard key={item.id} item={item} onPlay={onPlay} />
            ))}
          </div>
        )}

        {!loading && items.length > 0 && (
          <div className={styles.loadMore}>
            <button className={styles.loadMoreBtn} onClick={loadMore}>Load More</button>
          </div>
        )}
      </div>
    </div>
  )
}
