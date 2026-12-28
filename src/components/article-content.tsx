import type { FC } from "react";

import styles from "./content.module.css";

type ArticleContentProps = {
  id: string;
  pathname: string;
};

export const ArticleContent: FC<ArticleContentProps> = ({ id, pathname }) => (
  <article className={styles.content}>
    <p className={styles.eyebrow}>Artículo</p>
    <h1 className={styles.title}>Artículo {id}</h1>
    <p className={styles.route}>
      Ruta actual: <code>{pathname}</code>
    </p>
  </article>
);
