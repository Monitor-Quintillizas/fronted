import React from 'react';
import styles from '../styles/Dashboard.module.css';

export default function WallpaperBackground({ bgImage }) {
  return (
    <div className={styles.wallpaper}>
      <img
        key={bgImage}
        src={bgImage}
        alt="Wallpaper"
        className={styles.wallpaperImage}
      />
      <div className={styles.wallpaperOverlay} />
    </div>
  );
}
