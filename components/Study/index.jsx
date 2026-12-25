import styles from "./Study.module.css";

export const lessons = [
  ["מהי הנדסה תוך־תאית?", "What is intracellular engineering?"],
  ["איך תא מייצר חלבון?", "How does a cell make a protein?"],
  ["איך חלבון עוזר לנו לראות שינוי?", "How can a protein help us see a change?"],
  ["מתי תא משתמש בגן?", "When does a cell use a gene?"],
  ["מתי נרצה לקבל התראה?", "When would we want an alert?"],
  ["מה המספרים באמת אומרים?", "What do the numbers really mean?"],
  ["על מה אפשר לסמוך?", "What can we trust?"],
  ["איך מציגים רעיון שאפשר לבדוק?", "How do we present a testable idea?"],
];

export default function Study({ english = false }) {
  return (
    <section className={styles.study} id="study" dir={english ? "ltr" : "rtl"}>
      <div className={styles.inner}>
        <h1>{english ? "Study center" : "מרכז הלמידה"}</h1>
        <p className={styles.intro}>{english ? "Eight lessons in synthetic biology." : "שמונה שיעורים אינטראקטיביים בביולוגיה סינתטית."}</p>
        <ol className={styles.grid}>
          {lessons.map(([hebrewTitle, englishTitle], index) => (
            <li key={hebrewTitle}>
              <a className={styles.active} href={`/study/${index + 1}${english ? "?lang=en" : ""}`}>
                <span className={styles.number} aria-hidden="true">{index + 1}</span>
                <strong>{english ? englishTitle : hebrewTitle}</strong>
                <span className={styles.action} aria-hidden="true">{english ? "→" : "←"}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
