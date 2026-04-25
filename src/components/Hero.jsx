import React, { useState, useEffect, useCallback } from 'react'
import { imgUrl, genreNames } from '../utils/tmdb'
import styles from './Hero.module.css'

export default function Hero({ items = [], genreMap = {}, onPlay }) {
  const [idx, setIdx] = useState(0)

  const next = useCallback(() => setIdx(i => (i + 1) % items.length), [items.length])

  useEffect(() => {
    if (items.length < 2) return
    const t = setInterval(next, 7000)
    return () => clearInterval(t)
  }, [next, items.length])

  if (!items.length) return <div className={styles.heroEmpty} />

  const item = items[idx]
  const title = item.title || item.name || ''
  const year = (item.release_date || item.first_air_date || '').slice(0, 4)
  const rating = item.vote_average ? item.vote_average.toFixed(1) : '—'
  const genre = genreNames(item.genre_ids, genreMap)
  const overview = item.overview ? item.overview.slice(0, 200) + (item.overview.length > 200 ? '…' : '') : ''
  const backdrop = imgUrl(item.backdrop_path, 'original')
  const type = item.media_type === 'tv' ? 'tv' : 'movie'

  return (
    <section className={styles.hero}>
      <div
        className={styles.bg}
        style={{ backgroundImage: backdrop ? `url(${backdrop})` : 'none' }}
        key={idx}
      />
      <div className={styles.overlay} />

      <div className={`${styles.content} container`}>
        <div className={styles.badge}>🔥 Trending Now</div>
        <h1 className={styles.title}>{title}</h1>

        <div className={styles.meta}>
          <span className={styles.rating}>⭐ {rating}</span>
          {year && <><span className={styles.dot}>·</span><span>{year}</span></>}
          {genre && <><span className={styles.dot}>·</span><span>{genre}</span></>}
          <span className={styles.dot}>·</span>
          <span className={styles.typePill}>{type === 'tv' ? 'TV Show' : 'Movie'}</span>
        </div>

        <p className={styles.overview}>{overview}</p>

        <div className={styles.actions}>
          <button className={styles.btnPlay} onClick={() => onPlay(item, type)}>
            ▶ &nbsp;Watch Now
          </button>
          <button className={styles.btnInfo}>
            ℹ &nbsp;More Info
          </button>
        </div>

        <div className={styles.indicators}>
          {items.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot2} ${i === idx ? styles.dotActive : ''}`}
              onClick={() => setIdx(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
