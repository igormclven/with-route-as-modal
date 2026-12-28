import type { FC } from "react";

import styles from "./content.module.css";

type PostContentProps = {
  id: string;
  pathname: string;
};

export const PostContent: FC<PostContentProps> = ({ id, pathname }) => (
  <article className={styles.content}>
    <p className={styles.eyebrow}>Post</p>
    <h1 className={styles.title}>Post {id}</h1>
    <p className={styles.route}>
      Ruta actual: <code>{pathname}</code>
    </p>
  </article>
);
