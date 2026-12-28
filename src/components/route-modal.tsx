"use client";

import { useRouter } from "next/navigation";
import Modal from "react-modal";
import type { ReactNode } from "react";

import styles from "./route-modal.module.css";

type RouteModalProps = {
  children: ReactNode;
  label: string;
  returnToPrevious?: boolean;
};

export function RouteModal({ children, label, returnToPrevious = false }: RouteModalProps) {
  const router = useRouter();
  const close = () => {
    if (returnToPrevious) {
      router.back();
      return;
    }

    router.push("/");
  };

  return (
    <Modal
      isOpen
      onRequestClose={close}
      contentLabel={label}
      className={styles.modal}
      overlayClassName={styles.overlay}
    >
      <button
        type="button"
        className={styles.closeButton}
        onClick={close}
        aria-label="Cerrar modal"
      >
        ×
      </button>
      {children}
    </Modal>
  );
}
