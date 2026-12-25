import Head from "next/head";
import FieldLayout from "@/components/FieldLayout";
import s from "@/styles/FieldNotes.module.css";

export function getServerSideProps({ query }) { return { props: { hebrew: query.lang === "he" } }; }

export default function FieldNotes({ hebrew = false }) {
  const t = (en, he) => hebrew ? he : en;
  return (
    <FieldLayout english={!hebrew} languageHref={hebrew ? "/field-notes" : "/field-notes?lang=he"}>
      <Head><title>IsraGem 2027 | Landing page concept</title></Head>
      <main id="main">
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.intro}>
            <h1 id="hero-title">{t("The IsraGem", "תחרות")}<br />{t("competition", "ישראג׳ם")}</h1>
            <p>{t("What problem would you tackle with synthetic biology? Bring a team, investigate a question, and propose a solution you can explain to a room of judges.", "איזו בעיה תרצו לפתור בעזרת ביולוגיה סינתטית? הרכיבו צוות, חקרו שאלה והציעו פתרון שתוכלו להציג בפני השופטים.")}</p>
            <a className={s.button} href={hebrew ? "https://docs.google.com/forms/d/1y35NnIsmjgR_0ROrB5glcK9fhsRZxiC_QZ8a3q4A76I/viewform" : "https://docs.google.com/forms/d/1AuCYkwi5EJrHU66xAenE0isTJoIsD4E5BVqGJ2Efx1k/viewform"}>{t("Register a team ", "רישום צוות")}<span aria-hidden="true">↗</span></a>
          </div>
          <div className={s.specimen}>
            <img src="/field-notes-students.png" alt="Illustrative scene of high school students discussing their project in a teaching lab" />
          </div>
        </section>
        <section className={s.event} aria-label="Competition date">
          <span>{t("Competition day", "יום התחרות")}</span>
          <time dateTime="2027-05-05">{t("5 May 2027", "5 במאי 2027")}</time>
          <span>{t("For high school teams", "לתלמידי תיכון")}</span>
        </section>
        <section className={s.process} id="competition">
          <h2>{t("How it works", "איך משתתפים?")}</h2>
          <ol>
            <li><h3>{t("Choose a problem", "בוחרים בעיה")}</h3><p>{t("Make a team of up to five students and research a question that matters to you.", "מרכיבים צוות של עד חמישה תלמידים וחוקרים בעיה שמעסיקה אתכם.")}</p></li>
            <li><h3>{t("Make a two-minute film", "מצלמים סרטון")}</h3><p>{t("Explain the problem, how your solution would work and what you would test.", "מסבירים בשתי דקות מה הבעיה, איך הפתרון שלכם יעבוד ומה תרצו לבדוק.")}</p></li>
            <li><h3>{t("Present at the final", "מציגים בגמר")}</h3><p>{t("Finalists get feedback from mentors and present their ideas to the judges.", "הצוותים שיעלו לגמר יקבלו משוב ממומחים ויציגו את הרעיונות שלהם בפני השופטים.")}</p></li>
          </ol>
        </section>
        <section className={s.study}>
          <img src="/field-notes-team.png" alt="Illustrative scene of students sketching and discussing a project together" loading="lazy" />
          <div>
            <h2>{t("Study center", "מרכז הלמידה")}</h2>
            <p>{t("Eight lessons take you from how a cell works to how to present a testable idea.", "שמונה שיעורים שילוו אתכם מהיכרות עם התא ועד להצגת רעיון שאפשר לבדוק.")}</p>
            <a className={s.button} href={hebrew ? "/study" : "/study?lang=en"}>{t("Browse the lessons ", "לכל השיעורים")}<span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
    </FieldLayout>
  );
}
