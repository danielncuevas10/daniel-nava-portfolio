"use client";
import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (menuOpen) setMenuOpen(false);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    label: string
  ) => {
    e.preventDefault();
    setActive(label);
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ""} ${
          menuOpen ? styles.menuActive : ""
        }`}
      >
        <a
          href="#"
          className={styles.logo}
          onClick={(e) => handleNavClick(e, "hero", "")}
        >
          <span className={styles.logoName}>Daniel Nava</span>
        </a>

        <ul className={styles.links}>
          {navLinks.map(({ label, id }) => (
            <li key={label}>
              <a
                href={`#${id}`}
                className={`${styles.link} ${
                  active === label ? styles.active : ""
                }`}
                onClick={(e) => handleNavClick(e, id, label)}
              >
                {label}
                <span className={styles.dot} />
              </a>
            </li>
          ))}
        </ul>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
        </button>
      </nav>

      <div
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <ul className={styles.drawerLinks}>
          {navLinks.map(({ label, id }, i) => (
            <li
              key={label}
              className={`${styles.drawerItem} ${
                menuOpen ? styles.drawerItemVisible : ""
              }`}
              style={{ transitionDelay: menuOpen ? `${i * 60 + 80}ms` : "0ms" }}
            >
              <a
                href={`#${id}`}
                className={`${styles.drawerLink} ${
                  active === label ? styles.drawerActive : ""
                }`}
                onClick={(e) => handleNavClick(e, id, label)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        className={`${styles.backdrop} ${
          menuOpen ? styles.backdropVisible : ""
        }`}
        onClick={() => setMenuOpen(false)}
        aria-hidden
      />
    </>
  );
}
