"use client";

import Modal from "react-modal";
import { useCallback, type ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
  modal: ReactNode;
  className: string;
};

export function AppShell({ children, modal, className }: AppShellProps) {
  const setAppElement = useCallback((element: HTMLDivElement | null) => {
    if (element) {
      Modal.setAppElement(element);
    }
  }, []);

  return (
    <>
      <div id="app-content" className={className} ref={setAppElement}>
        {children}
      </div>
      {modal}
    </>
  );
}
