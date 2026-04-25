import React from 'react'
import MediaCard from './MediaCard'
import styles from './MediaGrid.module.css'

export default function MediaGrid({ items = [], type, genreMap, onPlay, loading }) {
  if (loading) {
    return (
      <div className={styles.grid}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className={styles.skeleton} />
        ))}
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {items.map(item => (
        <MediaCard
          key={item.id}
          item={item}
          type={item.media_type === 'tv' ? 'tv' : type}
          genreMap={genreMap}
          onClick={onPlay}
        />
      ))}
    </div>
  )
}
