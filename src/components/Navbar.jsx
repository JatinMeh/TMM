import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar({ onSearch }) {
  const [query, setQuery] = useState('')
  const location = useLocation()

  const handleChange = (e) => {
    setQuery(e.target.value)
    onSearch?.(e.target.value)
  }

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Movies', path: '/movies' },
    { label: 'TV Shows', path: '/tv' },
    { label: 'Anime', path: '/anime' },
  ]

  return (
    <nav className={styles.nav}>
      <div className={`${styles.inner} container`}>
        <Link to="/" className={styles.logo}>
          ToooMuch<span>Movies</span>
        </Link>

        <div className={styles.links}>
          {navLinks.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className={`${styles.link} ${location.pathname === l.path ? styles.active : ''}`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className={styles.right}>
          <div className={styles.searchWrap}>
            <span className={styles.searchIcon}>⌕</span>
            <input
              className={styles.searchInput}
              value={query}
              onChange={handleChange}
              placeholder="Search movies, shows..."
              type="search"
            />
          </div>
          {/* <button className={styles.loginBtn}>Sign In</button> */}
        </div>
      </div>
    </nav>
  )
}
