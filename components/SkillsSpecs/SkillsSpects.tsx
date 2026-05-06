"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./SkillsSpects.module.css";
import { specs, SpecEntry } from "@/data/info";

export default function SpecSheet() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.section} ref={ref}>
      <div className={styles.rule} />

      <div className={styles.grid}>
        {specs.map((row: SpecEntry, i: number) => (
          <div
            key={row.discipline}
            className={`${styles.row} ${visible ? styles.visible : ""}`}
            style={{ "--i": i } as React.CSSProperties}
          >
            <span className={styles.discipline}>{row.discipline}</span>

            <span className={styles.stack}>{row.stack.join("  ·  ")}</span>
          </div>
        ))}
      </div>

      <div className={styles.rule} />
    </section>
  );
}
