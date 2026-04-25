import { useState, useEffect } from 'react'
import { tmdb } from '../utils/tmdb'

export function useTmdb(path, params = '', deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!path) return
    setLoading(true)
    tmdb(path, params)
      .then(d => { setData(d); setLoading(false) })
      .catch(e => { setError(e); setLoading(false) })
  }, [path, params, ...deps])

  return { data, loading, error }
}

export function useGenreMap() {
  const [genreMap, setGenreMap] = useState({})
  useEffect(() => {
    Promise.all([
      tmdb('/genre/movie/list'),
      tmdb('/genre/tv/list'),
    ]).then(([movies, tv]) => {
      const map = {}
      ;[...(movies.genres || []), ...(tv.genres || [])].forEach(g => {
        map[g.id] = g.name
      })
      setGenreMap(map)
    })
  }, [])
  return genreMap
}

export function useSearch(query) {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!query || query.trim().length < 2) { setResults([]); return }
    const timer = setTimeout(async () => {
      setLoading(true)
      const data = await tmdb('/search/multi', `&query=${encodeURIComponent(query)}`)
      setResults((data.results || []).filter(r => r.media_type !== 'person'))
      setLoading(false)
    }, 400)
    return () => clearTimeout(timer)
  }, [query])

  return { results, loading }
}
