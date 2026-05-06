"use client";
import styles from "@/components/AboutMe/AboutMe.module.css";
import { personalInfo } from "@/data/info";
import { useEffect, useRef, useState } from "react";

export default function AboutMe() {
  const [isVisible, setIsVisible] = useState(false);
  const titleRef = useRef(null);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById("projects");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.AboutMeSection} id="about">
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.leftSection}>
            <div className={styles.title}>
              <h1
                ref={titleRef}
                className={`${styles.title} ${
                  isVisible ? styles.animateLine : ""
                }`}
              >
                Behind the Code
              </h1>
            </div>
            <h6>{personalInfo.about0}</h6>
            <p className={styles.text}>{personalInfo.about2}</p>
            <p className={styles.text}>{personalInfo.about3}</p>

            <h6
              style={{
                color: "var(--text)",
                opacity: "90%",
                fontWeight: "600",
                marginTop: "4rem",
              }}
            >
              5+ years building · 12 projects shipped
            </h6>
            <div className={styles.data}></div>
          </div>
          <div className={styles.rightSection}>
            <div className={styles.windowFrame}>
              <img
                src={personalInfo.pictureUrl}
                className={styles.revealedImage}
                alt="Daniel Nava"
              />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.arrow} onClick={scrollToNextSection}>
        <img
          src="/social-media/arrow.png"
          className={styles.arrowDown}
          alt="Arrow pointing down"
          width={30}
          height={30}
        />
      </div>
    </section>
  );
}
