import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import styles from "./Navigation.module.css";

export default function Navigation({
  homeText,
  competitionStepsText,
  tutorialsText,
  subscriptionText,
  overviewText,
  studyText,
}) {
  return (
    <nav className={styles.navigation} id='navigation'>
      <a href='#'>
        <FontAwesomeIcon icon={faXmark} className={styles.close_icon} />
      </a>
      <div className={styles.links}>
        <Image
          src='/isragem-logo-blue-transparent.png'
          alt='ISRAGEM I'
          width={480}
          height={107}
          priority
          className={styles.title}
        />
        <a href='#home'>
          <h2>{homeText}</h2>
        </a>
        <a href='#competition_steps'>
          <h2>{competitionStepsText}</h2>
        </a>
        <a href='#tutorials'>
          <h2>{tutorialsText}</h2>
        </a>
        <a href='#study'>
          <h2>{studyText}</h2>
        </a>
        <a href='#subscription'>
          <h2>{subscriptionText}</h2>
        </a>
        <a href='#overview'>
          <h2>{overviewText}</h2>
        </a>
      </div>
    </nav>
  );
}
