import React from 'react'
import MediaGrid from './MediaGrid'
import styles from './Section.module.css'

export default function Section({ title, accent, items, type, genreMap, onPlay, loading, seeAll }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>
            {title} <span className={styles.accent}>{accent}</span>
          </h2>
          {seeAll && (
            <button className={styles.seeAll} onClick={seeAll}>
              See all →
            </button>
          )}
        </div>
        <MediaGrid
          items={items}
          type={type}
          genreMap={genreMap}
          onPlay={onPlay}
          loading={loading}
        />
      </div>
    </section>
  )
}
