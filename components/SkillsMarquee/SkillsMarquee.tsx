import { personalInfo } from "@/data/info";
import styles from "@/components/SkillsMarquee/SkillsMarquee.module.css";

export default function SkillsMarquee() {
  const displaySkills = [
    ...personalInfo.skills,
    ...personalInfo.skills,
    ...personalInfo.skills,
    ...personalInfo.skills,
    ...personalInfo.skills,
  ];
  return (
    <div className={styles.container}>
      <div className={styles.scrollWrapper}>
        {displaySkills.map((skill, index) => (
          <span key={`${skill}-${index}`} className={styles.badge}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
