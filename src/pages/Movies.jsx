import React, { useState, useEffect } from 'react'
import Section from '../components/Section'
import { tmdb } from '../utils/tmdb'
import styles from './BrowsePage.module.css'

const CATEGORIES = [
  { label: 'Popular', path: '/movie/popular' },
  { label: 'Top Rated', path: '/movie/top_rated' },
  { label: 'Now Playing', path: '/movie/now_playing' },
  { label: 'Upcoming', path: '/movie/upcoming' },
]

export default function Movies({ genreMap, onPlay }) {
  const [category, setCategory] = useState(CATEGORIES[0])
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    setLoading(true)
    setPage(1)
    tmdb(category.path).then(d => {
      setItems(d.results || [])
      setLoading(false)
    })
  }, [category])

  const loadMore = () => {
    const nextPage = page + 1
    tmdb(category.path, `&page=${nextPage}`).then(d => {
      setItems(prev => [...prev, ...(d.results || [])])
      setPage(nextPage)
    })
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>Movies</h1>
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
      </div>
      <Section
        title={category.label}
        accent="Movies"
        items={items}
        type="movie"
        genreMap={genreMap}
        onPlay={onPlay}
        loading={loading}
      />
      {!loading && items.length > 0 && (
        <div className={styles.loadMore}>
          <button className={styles.loadMoreBtn} onClick={loadMore}>
            Load More
          </button>
        </div>
      )}
    </div>
  )
}
