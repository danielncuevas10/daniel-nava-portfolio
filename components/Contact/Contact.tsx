"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Contact.module.css";
import { personalInfo } from "@/data/info";
import Button from "@/components/Buttons/Buttons";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className={styles.section} ref={ref}>
      <div className={styles.title}>
        <h1
          ref={titleRef}
          className={`${styles.title} ${isVisible ? styles.animateLine : ""}`}
        >
          Get in Touch
        </h1>

        <p className={styles.sub}>{personalInfo.bye}</p>

        <div className={styles.buttons}>
          <Button
            variant="primary"
            text="Send an Email"
            href="mailto:danielnava.dev@gmail.com"
          />
          <Button
            variant="secondary"
            text="Download CV"
            href="/Daniel_Nava_Frontend_Engineer.pdf"
          />
        </div>

        <div className={styles.socials}>
          <a
            href="https://github.com/danielncuevas10"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            GitHub
          </a>
          <span className={styles.socialDot} />
          <a
            href="https://www.linkedin.com/in/daniel-nava-dev/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            LinkedIn
          </a>
        </div>
        <a href="mailto:danielnava.dev@gmail.com" className={styles.socialLink}>
          danielnava.dev@gmail.com
        </a>
      </div>

      <div className={styles.footer}>
        <span className={styles.footerName}>Daniel Nava</span>
        <span className={styles.footerCopy}>© 2026</span>
      </div>
    </section>
  );
}
