import React, { useState, useEffect, useCallback } from 'react'
import { buildEmbedUrl } from '../utils/tmdb'
import styles from './PlayerModal.module.css'

const SERVERS = ['lamda', 'sigma', 'alfa', 'gama', 'beta', 'delta', 'hexa']
const SERVER_LABELS = {
  lamda: 'Lambda', sigma: 'Sigma', alfa: 'Alfa',
  gama: 'Gamma', beta: 'Beta', delta: 'Delta', hexa: 'Hexa',
}

export default function PlayerModal({ item, type, onClose }) {
  const [server, setServer] = useState('lamda')
  const [season, setSeason] = useState(1)
  const [episode, setEpisode] = useState(1)
  const [subDub, setSubDub] = useState('sub')
  const [iframeSrc, setIframeSrc] = useState('')

  const totalSeasons = item?.number_of_seasons || 3
  const totalEpisodes = 20 // default display; TMDB requires extra call for real count

  const buildUrl = useCallback(() => {
    return buildEmbedUrl({ type, id: item?.id, season, episode, subDub, server })
  }, [type, item, season, episode, subDub, server])

  useEffect(() => {
    if (item) setIframeSrc(buildUrl())
  }, [server, season, episode, subDub, item])

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!item) return null
  const title = item.title || item.name || ''

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>

        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.title}>{title}</div>
            {type === 'tv' && (
              <div className={styles.epLabel}>
                S{String(season).padStart(2,'0')} · E{String(episode).padStart(2,'0')}
              </div>
            )}
          </div>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.playerWrap}>
          <iframe
            src={iframeSrc}
            className={styles.iframe}
            allowFullScreen
            allow="autoplay; fullscreen"
            frameBorder="0"
            scrolling="no"
          />
        </div>

        <div className={styles.controls}>
          {/* Servers */}
          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>Server</span>
            <div className={styles.btnRow}>
              {SERVERS.map(s => (
                <button
                  key={s}
                  className={`${styles.controlBtn} ${server === s ? styles.active : ''}`}
                  onClick={() => setServer(s)}
                >
                  {SERVER_LABELS[s]}
                </button>
              ))}
            </div>
          </div>

          {/* TV: Season + Episodes */}
          {type === 'tv' && (
            <>
              <div className={styles.divider} />
              <div className={styles.controlGroup}>
                <span className={styles.controlLabel}>Season</span>
                <div className={styles.btnRow}>
                  {Array.from({ length: Math.min(totalSeasons, 10) }, (_, i) => i + 1).map(s => (
                    <button
                      key={s}
                      className={`${styles.controlBtn} ${season === s ? styles.active : ''}`}
                      onClick={() => { setSeason(s); setEpisode(1) }}
                    >
                      S{s}
                    </button>
                  ))}
                </div>
              </div>
              <div className={styles.controlGroup}>
                <span className={styles.controlLabel}>Episode</span>
                <div className={styles.epGrid}>
                  {Array.from({ length: totalEpisodes }, (_, i) => i + 1).map(e => (
                    <button
                      key={e}
                      className={`${styles.epBtn} ${episode === e ? styles.active : ''}`}
                      onClick={() => setEpisode(e)}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Anime: Sub/Dub */}
          {(type === 'anime' || type === 'animepahe') && (
            <>
              <div className={styles.divider} />
              <div className={styles.controlGroup}>
                <span className={styles.controlLabel}>Audio</span>
                <div className={styles.btnRow}>
                  {['sub', 'dub', 'hindi'].map(d => (
                    <button
                      key={d}
                      className={`${styles.controlBtn} ${subDub === d ? styles.active : ''}`}
                      onClick={() => setSubDub(d)}
                    >
                      {d.charAt(0).toUpperCase() + d.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className={styles.controlGroup}>
                <span className={styles.controlLabel}>Episode</span>
                <div className={styles.epGrid}>
                  {Array.from({ length: totalEpisodes }, (_, i) => i + 1).map(e => (
                    <button
                      key={e}
                      className={`${styles.epBtn} ${episode === e ? styles.active : ''}`}
                      onClick={() => setEpisode(e)}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  )
}
