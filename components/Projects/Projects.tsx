"use client";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import styles from "@/components/Projects/Projects.module.css";
import { useTransition, animated, config } from "@react-spring/web";
import Image from "next/image";

export default function Projects() {
  const [filter, setFilter] = useState("fullstack");

  const filteredProjects = projects.filter(
    (project) => project.category === filter
  );

  const [isVisible, setIsVisible] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const transitions = useTransition(filteredProjects, {
    keys: (project) => project.id,
    from: { opacity: 0, transform: "translateY(20px)" },
    enter: { opacity: 1, transform: "translateY(0px)" },
    leave: { opacity: 0, display: "none" },
    trail: 100,
    config: { ...config.gentle, tension: 200, friction: 25 },
  });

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
    <section className={styles.projectSection} id="projects">
      <div className={styles.title}>
        <h1
          ref={titleRef}
          className={`${styles.title} ${isVisible ? styles.animateLine : ""}`}
        >
          Projects
        </h1>
        <div className={styles.positions}>
          <button
            className={filter === "fullstack" ? styles.active : ""}
            onClick={() => setFilter("fullstack")}
          >
            Full-Stack Web
          </button>
          <button
            className={filter === "data-science" ? styles.active : ""}
            onClick={() => setFilter("data-science")}
          >
            Data Science
          </button>
          <button
            className={filter === "UI-UX Design" ? styles.active : ""}
            onClick={() => setFilter("UI-UX Design")}
          >
            UX-UI Design
          </button>
        </div>
      </div>

      <div
        className={styles.projectsGrid}
      >
        {transitions((style, project) => (
          <animated.div
            key={project.id}
            style={{
              ...style,
              willChange: "transform, opacity",
            }}
            className={styles.card}
          >
            <Image
              src={project.imagePath}
              alt={project.title}
              width={600}
              height={380}
              className={styles.cardImage}
            />
            <h5>{project.context} </h5>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <div className={styles.skillsContainer}>
              {project.skills.map((skill, index) => (
                <span key={index} className={styles.skillBadge}>
                  {skill}
                </span>
              ))}
            </div>

            <div className={styles.linksContainer}>
              {project.links?.[0] && (
                <div className={styles.linkAndArrow}>
                  <a
                    href={project.links[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkButton}
                  >
                    Live
                    <img
                      src="/social-media/arrow.png"
                      className={styles.arrowDown}
                      alt="Arrow"
                      width={30}
                      height={30}
                    />
                  </a>
                </div>
              )}

              {project.links?.[1] && (
                <div className={styles.linkAndArrow}>
                  <a
                    href={project.links[1]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkButton}
                  >
                    Github
                    <img
                      src="/social-media/github.png"
                      className={styles.socialIcons}
                      alt="Github"
                      width={40}
                      height={40}
                    />
                  </a>
                </div>
              )}
            </div>
          </animated.div>
        ))}
      </div>
    </section>
  );
}
