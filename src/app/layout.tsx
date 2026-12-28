import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AppShell } from "@/components/app-shell";

import "./globals.css";
import styles from "./layout.module.css";

export const metadata: Metadata = {
  title: {
    default: "Rutas como modal",
    template: "%s | Rutas como modal",
  },
  description:
    "Ejemplo de Next.js App Router con Parallel Routes e Intercepting Routes para abrir contenido en un modal.",
};

type RootLayoutProps = {
  children: ReactNode;
  modal: ReactNode;
};

export default function RootLayout({ children, modal }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>
        <AppShell className={styles.content} modal={modal}>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
