import styles from "./Buttons.module.css";

interface ButtonProps {
  text: string;
  variant: "primary" | "secondary";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  href?: string;
}

export default function Button({ text, variant, onClick, href }: ButtonProps) {
  const variantClass =
    variant === "primary" ? styles.primary : styles.secondary;

  const combinedClasses = `${styles.btn} ${variantClass}`;

  if (href) {
    return (
      <a
        href={href}
        className={combinedClasses}
        target="_blank"
        rel="noopener noreferrer"
      >
        {text}
      </a>
    );
  }

  return (
    <button className={combinedClasses} onClick={onClick}>
      {text}
    </button>
  );
}
