import React from 'react'
import { imgUrl } from '../utils/tmdb'
import styles from './MediaCard.module.css'

export default function MediaCard({ item, type, genreMap = {}, onClick }) {
  const title = item.title || item.name || 'Unknown'
  const rating = item.vote_average ? item.vote_average.toFixed(1) : '—'
  const year = (item.release_date || item.first_air_date || '').slice(0, 4)
  const poster = imgUrl(item.poster_path, 'w342')

  const typeLabel = type === 'tv' ? 'TV' : type === 'anime' ? 'Anime' : 'Film'

  return (
    <div className={styles.card} onClick={() => onClick?.(item, type)}>
      {poster
        ? <img className={styles.poster} src={poster} alt={title} loading="lazy" />
        : <div className={styles.posterFallback}>🎬</div>
      }
      <span className={styles.badge}>{typeLabel}</span>
      <div className={styles.playIcon}>▶</div>
      <div className={styles.overlay} />
      <div className={styles.info}>
        <div className={styles.infoTitle}>{title}</div>
        <div className={styles.infoMeta}>
          <span className={styles.rating}>⭐ {rating}</span>
          {year && <span>{year}</span>}
        </div>
      </div>
    </div>
  )
}
