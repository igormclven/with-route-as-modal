import Link from "next/link";

import { getArticlePath, getPostIds, getPostPath } from "@/lib/posts";

import styles from "./post-card-grid.module.css";

export function PostCardGrid() {
  const ids = getPostIds();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Next.js App Router</p>
        <h1>Rutas como modal</h1>
        <p className={styles.intro}>
          La navegación cliente abre un modal sin perder la página de fondo. Una recarga o acceso
          directo muestra la ruta real.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="intercepting-title">
        <h2 id="intercepting-title">Intercepting Routes</h2>
        <p>Al abrir un post se intercepta la navegación y se muestra un modal.</p>
        <div className={styles.grid}>
          {ids.map((id) => (
            <Link
              key={id}
              href={getPostPath(id)}
              className={styles.card}
              aria-label={`Abrir post ${id}`}
            >
              {id}
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="article-title">
        <h2 id="article-title">Dynamic Routes con modal persistente</h2>
        <p>Los artículos se muestran en un modal incluso después de recargar.</p>
        <div className={styles.grid}>
          {ids.map((id) => (
            <Link
              key={id}
              href={getArticlePath(id)}
              className={styles.card}
              aria-label={`Abrir artículo ${id}`}
            >
              {id}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
