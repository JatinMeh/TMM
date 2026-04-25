import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PlayerModal from './components/PlayerModal'
import Home from './pages/Home'
import Movies from './pages/Movies'
import TvShows from './pages/TvShows'
import Anime from './pages/Anime'
import { loadGenreMap, tmdb } from './utils/tmdb'
import { useSearch } from './hooks/useTmdb'

export default function App() {
  const [genreMap, setGenreMap] = useState({})
  const [player, setPlayer] = useState(null) // { item, type }
  const [searchQuery, setSearchQuery] = useState('')
  const { results: searchResults } = useSearch(searchQuery)

  useEffect(() => {
    loadGenreMap().then(setGenreMap)
  }, [])

  const openPlayer = (item, type) => {
    // Fetch full TV details for season count
    if (type === 'tv' && !item.number_of_seasons) {
      tmdb(`/tv/${item.id}`).then(full => {
        setPlayer({ item: { ...item, ...full }, type })
      })
    } else {
      setPlayer({ item, type })
    }
  }

  const closePlayer = () => setPlayer(null)

  return (
    <>
      <Navbar onSearch={setSearchQuery} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              genreMap={genreMap}
              onPlay={openPlayer}
              searchQuery={searchQuery}
              searchResults={searchResults}
            />
          }
        />
        <Route path="/movies" element={<Movies genreMap={genreMap} onPlay={openPlayer} searchQuery={searchQuery}/>} />
        <Route path="/tv" element={<TvShows genreMap={genreMap} onPlay={openPlayer} searchQuery={searchQuery}/>} />
        <Route path="/anime" element={<Anime onPlay={openPlayer} searchQuery={searchQuery}/>} />
      </Routes>

      <Footer />

      {player && (
        <PlayerModal
          item={player.item}
          type={player.type}
          onClose={closePlayer}
        />
      )}
    </>
  )
}
