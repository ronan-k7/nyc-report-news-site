"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./PardonsScrutinyArticle.module.css";

export default function PardonsScrutinySidebar({ children }: { children: ReactNode }) {
  const railRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const observer = new ResizeObserver(() => {
      rail.style.setProperty("--pardons-rail-height", `${rail.offsetHeight}px`);
    });
    observer.observe(rail);
    return () => observer.disconnect();
  }, []);

  return (
    <aside ref={railRef} className={styles.rail} aria-label="People, case details and documents">
      {children}
    </aside>
  );
}
