import Head from "next/head";
import styles from "@/styles/DesignPreview.module.css";

export function getServerSideProps({ query }) {
  return { props: { english: query.lang === "en" } };
}

export default function DesignPreview({ english }) {
  const t = (hebrew, translation) => english ? translation : hebrew;
  const study = t("/study", "/study?lang=en");
  const registration = "https://docs.google.com/forms/d/" +
    t("1y35NnIsmjgR_0ROrB5glcK9fhsRZxiC_QZ8a3q4A76I", "1AuCYkwi5EJrHU66xAenE0isTJoIsD4E5BVqGJ2Efx1k") + "/viewform";
  const steps = [
    [t("בוחרים בעיה", "Choose a problem"), t("מרכיבים צוות של עד חמישה תלמידים וחוקרים בעיה שתרצו לפתור.", "Form a team of up to five students and investigate a problem you want to solve.")],
    [t("מציגים פתרון", "Pitch your solution"), t("מצלמים סרטון של שתי דקות שמסביר את הבעיה ואת הפתרון שלכם.", "Make a two-minute video explaining the problem and your proposed solution.")],
    [t("מגיעים לגמר", "Present at the final"), t("הצוותים שיעלו לגמר יקבלו משוב ממומחים ויציגו את הרעיון בפני שופטים.", "Finalists get feedback from mentors and present their idea to the judges.")],
  ];
  return (
    <div className={styles.page} lang={t("he", "en")} dir={t("rtl", "ltr")}>
      <Head><title>{t("ישראג׳ם | הצעת עיצוב", "IsraGem | Design proposal")}</title></Head>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <a href={t("/", "/?lang=en")}><img src="/isragem-logo-blue-transparent.png" alt="IsraGem" /></a>
          <nav aria-label={t("ניווט ראשי", "Main navigation")}>
            <a href="#competition">{t("איך משתתפים", "How it works")}</a>
            <a href={study}>{t("מרכז הלמידה", "Study center")}</a>
            <a href="#videos">{t("סרטוני דוגמה", "Example videos")}</a>
          </nav>
          <a href={t("/design-preview?lang=en", "/design-preview")}>{t("English", "עברית")}</a>
        </div>
      </header>
      <main>
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <h1>{t("תחרות ישראג׳ם", "The IsraGem competition")}</h1>
            <p>{t("תלמידי תיכון עובדים בצוותים, חוקרים בעיה אמיתית ומציעים פתרון בעזרת ביולוגיה סינתטית.", "High school students work in teams to investigate a real problem and propose a solution using synthetic biology.")}</p>
            <a className={styles.button} href={registration}>{t("רישום צוות", "Register a team")}</a>
            <div className={styles.date}>
              <time dateTime="2027-05-05">{t("5 במאי 2027", "5 May 2027")}</time>
              <span>{t("אירוע התחרות", "Competition day")}</span>
            </div>
          </div>
        </section>
        <section className={styles.wrap + " " + styles.competition} id="competition">
          <h2>{t("איך משתתפים?", "How it works")}</h2>
          <ol>{steps.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}</ol>
        </section>
        <section className={styles.learning}>
          <div className={styles.wrap}>
            <div>
              <h2>{t("מרכז הלמידה", "Study center")}</h2>
              <p>{t("שמונה שיעורים אינטראקטיביים בביולוגיה סינתטית.", "Eight interactive lessons in synthetic biology, available in Hebrew.")}</p>
            </div>
            <a className={styles.button} href={study}>{t("לכל השיעורים", "Browse lessons")}</a>
          </div>
        </section>
        <section className={styles.wrap + " " + styles.videos} id="videos">
          <h2>{t("סרטוני דוגמה", "Example videos")}</h2>
          <div>
            {["1cnAvtam7dckdiPY54zfYnxF3brCiWAMy", "1LVEdWSlsXRD9S20gqd7tsAKwu7Eww8bH"].map((id, index) => (
              <iframe key={id} src={`https://drive.google.com/file/d/${id}/preview`} title={t("סרטון דוגמה", "Example video") + " " + (index + 1)} allow="autoplay; fullscreen" allowFullScreen loading="lazy" />
            ))}
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <img src="/isragem-logo-blue-transparent.png" alt="IsraGem" />
          <a href={t("/", "/?lang=en")}>{t("חזרה לאתר הנוכחי", "Back to the current site")}</a>
        </div>
      </footer>
    </div>
  );
}
