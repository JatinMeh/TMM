const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE = 'https://api.themoviedb.org/3'
export const IMG = 'https://image.tmdb.org/t/p/'
export const EMBED = import.meta.env.VITE_EMBED_BASE || 'https://vidnest.fun'

export const imgUrl = (path, size = 'w500') =>
  path ? `${IMG}${size}${path}` : ''

export async function tmdb(path, params = '') {
  try {
    const res = await fetch(`${BASE}${path}?api_key=${API_KEY}${params}`)
    if (!res.ok) throw new Error(res.statusText)
    return await res.json()
  } catch (e) {
    console.error('TMDB error:', e)
    return { results: [] }
  }
}

export function buildEmbedUrl({ type, id, season, episode, subDub, server }) {
  const base = EMBED
  let url = ''
  if (type === 'movie') {
    url = `${base}/movie/${id}`
  } else if (type === 'tv') {
    url = `${base}/tv/${id}/${season || 1}/${episode || 1}`
  } else if (type === 'anime') {
    url = `${base}/anime/${id}/${episode || 1}/${subDub || 'sub'}`
  } else if (type === 'animepahe') {
    url = `${base}/animepahe/${id}/${episode || 1}/${subDub || 'sub'}`
  }
  if (server) url += `?server=${server}`
  return url
}

export function genreNames(ids = [], map = {}) {
  return ids.slice(0, 2).map(id => map[id]).filter(Boolean).join(' · ')
}

export async function loadGenreMap() {
  const [movies, tv] = await Promise.all([
    tmdb('/genre/movie/list'),
    tmdb('/genre/tv/list'),
  ])
  const map = {}
  ;[...(movies.genres || []), ...(tv.genres || [])].forEach(g => {
    map[g.id] = g.name
  })
  return map
}
