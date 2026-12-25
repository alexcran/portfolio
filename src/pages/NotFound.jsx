import { Link } from 'react-router-dom';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>
        This page doesn't exist, or it has moved.{' '}
        <Link to="/" className="prose-link">Go to the homepage</Link>
      </p>
    </main>
  );
}
