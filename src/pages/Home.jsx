import React, { useState, useEffect } from 'react'
import Hero from '../components/Hero'
import Section from '../components/Section'
import { tmdb } from '../utils/tmdb'

export default function Home({ genreMap, onPlay, searchQuery, searchResults }) {
  const [trending, setTrending] = useState([])
  const [tvShows, setTvShows] = useState([])
  const [topRated, setTopRated] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      tmdb('/trending/movie/week'),
      tmdb('/trending/tv/week'),
      tmdb('/movie/top_rated'),
    ]).then(([movies, tv, top]) => {
      setTrending(movies.results || [])
      setTvShows(tv.results || [])
      setTopRated(top.results || [])
      setLoading(false)
    })
  }, [])

  const heroItems = trending.slice(0, 6).map(m => ({ ...m, media_type: 'movie' }))

  if (searchQuery && searchQuery.trim().length > 1) {
    return (
      <div style={{ paddingTop: '1rem', paddingBottom: '4rem' }}>
        <Section
          title="Search"
          accent="Results"
          items={searchResults}
          type="movie"
          genreMap={genreMap}
          onPlay={onPlay}
        />
      </div>
    )
  }

  return (
    <>
      <Hero items={heroItems} genreMap={genreMap} onPlay={onPlay} />
      <div style={{ paddingBottom: '4rem' }}>
        <Section
          title="Trending"
          accent="Movies"
          items={trending.slice(0, 18)}
          type="movie"
          genreMap={genreMap}
          onPlay={onPlay}
          loading={loading}
        />
        <Section
          title="Popular"
          accent="TV Shows"
          items={tvShows.slice(0, 18)}
          type="tv"
          genreMap={genreMap}
          onPlay={onPlay}
          loading={loading}
        />
        <Section
          title="Top"
          accent="Rated"
          items={topRated.slice(0, 18)}
          type="movie"
          genreMap={genreMap}
          onPlay={onPlay}
          loading={loading}
        />
      </div>
    </>
  )
}
