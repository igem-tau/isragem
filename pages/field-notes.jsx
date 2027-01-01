import Head from "next/head";
import FieldLayout from "@/components/FieldLayout";
import PhotoCarousel from "@/components/PhotoCarousel";
import CompetitionSchedule from "@/components/CompetitionSchedule";
import BiologyIntroduction from "@/components/BiologyIntroduction";
import SyntheticBiologyExamples from "@/components/SyntheticBiologyExamples";
import { arabicHome } from "@/components/arabicHome";
import { resolveLanguage, languageUrl } from "@/components/siteLanguage";
import s from "@/styles/FieldNotes.module.css";

export function getServerSideProps({ query }) { return { props: { language: resolveLanguage(query.lang) } }; }

export default function FieldNotes({ language: selectedLanguage, hebrew = false }) {
  const language = selectedLanguage || (hebrew ? "he" : "en");
  const isHebrew = language === "he";
  const t = (en, he) => {
    if (language === "he") return he;
    if (language === "ar") {


      return arabicHome[en] || en;
    }
    return en;
  };
  return (
    <FieldLayout language={language}>
      <Head><title>{language === "ar" ? "إسراجيم 2027" : isHebrew ? "ישראג׳ם 2027" : "IsraGem 2027"}</title></Head>
      <main id="main">
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={s.intro}>
            <h1 id="hero-title">{t("The IsraGem", "תחרות")}<br />{t("competition", "ישראג׳ם")}</h1>
            <p>{t("What problem would you tackle with synthetic biology? Bring a team, investigate a question, and propose a solution you can explain to a room of judges.", "איזו בעיה תרצו לפתור בעזרת ביולוגיה סינתטית? הרכיבו צוות, חקרו שאלה והציעו פתרון שתוכלו להציג בפני השופטים.")}</p>
            <a className={s.button} href="https://docs.google.com/forms/d/e/1FAIpQLSd3K3Tlf4KDlyQbJ92xksZYCBwMkcN7lpHi73HDeCywKOEBQg/viewform?usp=preview" target="_blank" rel="noopener noreferrer">{t("Register a team ", "רישום צוות")}<span aria-hidden="true">↗</span></a>
          </div>
          <div className={s.specimen}><PhotoCarousel language={language} /></div>
        </section>
        <CompetitionSchedule language={language} />
        <BiologyIntroduction language={language} />
        <section className={s.process} id="competition">
          <h2>{t("How it works", "איך משתתפים?")}</h2>
          <ol>
            <li><h3>{t("Choose a problem", "בוחרים בעיה")}</h3><p>{t("Make a team of up to five students and research a question that matters to you.", "מרכיבים צוות של עד חמישה תלמידים וחוקרים בעיה שמעסיקה אתכם.")}</p></li>
            <li><h3>{t("Make a two-minute film", "מצלמים סרטון")}</h3><p>{t("Explain the problem, how your solution would work and what you would test.", "מסבירים בשתי דקות מה הבעיה, איך הפתרון שלכם יעבוד ומה תרצו לבדוק.")}</p></li>
            <li><h3>{t("Present at the final", "מציגים בגמר")}</h3><p>{t("Finalists get feedback from mentors and present their ideas to the judges.", "הצוותים שיעלו לגמר יקבלו משוב ממומחים ויציגו את הרעיונות שלהם בפני השופטים.")}</p></li>
          </ol>
        </section>
        <section className={s.videos} id="videos" aria-labelledby="videos-title">
          <h2 id="videos-title">{t("Example videos", "סרטוני דוגמה")}</h2>
          <div className={s.videoGrid}>
            {[
              { id: "1cnAvtam7dckdiPY54zfYnxF3brCiWAMy", school: { he: "אורט אבין", ar: "أورط إبين", en: "ORT Ebin" } },
              { id: "1LVEdWSlsXRD9S20gqd7tsAKwu7Eww8bH", school: { he: "אום אל פחם", ar: "أم الفحم", en: "Umm al-Fahm" } },
            ].map(({ id, school }) => (
              <figure key={id}>
                <iframe
                  src={`https://drive.google.com/file/d/${id}/preview`}
                  title={`${school[language]} - ${language === "he" ? "סרטון לדוגמה מתחרות ISRAGEM 2025" : language === "ar" ? "فيديو نموذجي من مسابقة ISRAGEM 2025" : "Example video from the ISRAGEM 2025 competition"}`}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  loading="lazy"
                />
                <figcaption>{school[language]} - {language === "he" ? "סרטון לדוגמה מתחרות ISRAGEM 2025" : language === "ar" ? "فيديو نموذجي من مسابقة ISRAGEM 2025" : "Example video from the ISRAGEM 2025 competition"}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className={s.study}>
          <img className={s.studyPhoto} src="/isragem-photo-1-enhanced.webp" alt={t("Students attending a group presentation", "תלמידים משתתפים במפגש קבוצתי")} loading="lazy" />
          <div>
            <h2>{t("Study center", "מרכז הלמידה")}</h2>
            <p>{t("Eight lessons take you from how a cell works to how to present a testable idea.", "שמונה שיעורים שילוו אתכם מהיכרות עם התא ועד להצגת רעיון שאפשר לבדוק.")}</p>
            <a className={s.button} href={languageUrl("/study", language)}>{t("Browse the lessons ", "לכל השיעורים")}<span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <SyntheticBiologyExamples language={language} />
      </main>
    </FieldLayout>
  );
}
