"use client";
import { personalInfo } from "@/data/info";
import { useState, useEffect } from "react";
import styles from "@/components/Hero/Hero.module.css";
import Image from "next/image";
import Button from "@/components/Buttons/Buttons";
import SkillsMarquee from "../SkillsMarquee/SkillsMarquee";
import { useSpring, animated, config } from "@react-spring/web";

export default function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(550);

  const leftContentSpring = useSpring({
    from: { opacity: 0, x: -30 },
    to: { opacity: 1, x: 0 },
    config: config.gentle,
    delay: 300,
  });

  const rightContentSpring = useSpring({
    from: { opacity: 0, scale: 1.15, y: 20 },
    to: { opacity: 1, scale: 1, y: 0 },
    config: config.slow,
    delay: 500,
  });

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % personalInfo.title.length;
      const fullText = personalInfo.title[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 50);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const handleContactClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section className={styles.heroSection}>
        <div className={styles.content}>
          <animated.div
            style={{
              ...leftContentSpring,
              willChange: "transform, opacity",
            }}
            className={styles.contentLeft}
          >
            <h1 className={styles.accent}>{personalInfo.name}</h1>
            <h2 className={styles.subtitle}>
              I am a <span className="font-mono text-accent">{text}</span>
              <span className={styles.cursor}>|</span>
            </h2>
            <div className={styles.buttons}>
              <Button
                variant="primary"
                text="Download CV"
                href="/Daniel_Nava_Frontend_Engineer.pdf"
              />
              <Button
                variant="secondary"
                text="Contact Me"
                onClick={handleContactClick}
              />
            </div>
            <h3 className={styles.about}>{personalInfo.about}</h3>
            <div className={styles.socialMedia}>
              <a href="https://github.com/danielncuevas10" target="_blank" rel="noopener noreferrer">
                <img
                  src="/social-media/github.png"
                  className={styles.socialIcons}
                  alt="Github"
                  width={40}
                  height={40}
                />
              </a>
              <a
                href="https://www.linkedin.com/in/daniel-nava-dev/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/social-media/linkedin.png"
                  className={styles.socialIcons}
                  alt="LinkedIn"
                  width={40}
                  height={40}
                />
              </a>
            </div>
          </animated.div>

          <animated.div
            style={{ ...rightContentSpring, willChange: "transform, opacity" }}
            className={styles.contentRight}
          >
            <Image
              src={personalInfo.landingUrl}
              alt="Daniel Info"
              width={750}
              height={750}
              priority
            />
          </animated.div>
        </div>
      </section>
      <SkillsMarquee />
    </>
  );
}
