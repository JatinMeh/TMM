import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.logo}>ToooMuchMovies</div>
        <p className={styles.tagline}>
          Stream movies, TV shows & anime for free.
        </p>
        <p className={styles.sub}>
          Powered by ToooMuch · © {new Date().getFullYear()} For entertainment purposes only.
        </p>
      </div>
    </footer>
  )
}
