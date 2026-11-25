import { ThemeToggle } from './ThemeToggle';
import styles from './Nav.module.css';

/** Lightweight header for standalone product pages (e.g. phosphor.html) —
 * same look as the main Nav, but linking back to the portfolio instead of
 * repeating its in-page section anchors. */
export function ProductNav() {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <a className={styles.wordmark} href="/">
          <span className={styles.mark}>&#9670;</span> Anuj Tyagi
        </a>
        <nav className={styles.links}>
          <a href="/#projects">&larr; All Projects</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
