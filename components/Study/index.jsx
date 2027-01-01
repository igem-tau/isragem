import { languageUrl } from "@/components/siteLanguage";
import StudyVideoLibrary from "./StudyVideoLibrary";
import styles from "./Study.module.css";

export const lessons = [
  ["מהי הנדסה תוך־תאית?", "What is intracellular engineering?", "ما هي الهندسة داخل الخلية؟"],
  ["איך תא מייצר חלבון?", "How does a cell make a protein?", "كيف تُنتج الخلية البروتين؟"],
  ["איך חלבון עוזר לנו לראות שינוי?", "How can a protein help us see a change?", "كيف يساعدنا البروتين على رؤية التغيير؟"],
  ["מתי תא משתמש בגן?", "When does a cell use a gene?", "متى تستعمل الخلية الجين؟"],
  ["מתי נרצה לקבל התראה?", "When would we want an alert?", "متى نريد أن نتلقّى إنذارًا؟"],
  ["מה המספרים באמת אומרים?", "What do the numbers really mean?", "ماذا تقول الأعداد فعلًا؟"],
  ["על מה אפשר לסמוך?", "What can we trust?", "على ماذا يمكن أن نعتمد؟"],
  ["איך מציגים רעיון שאפשר לבדוק?", "How do we present a testable idea?", "كيف نعرض فكرة يمكن فحصها؟"],
];

export default function Study({ english = false, language: selectedLanguage }) {
  const language = selectedLanguage || (english ? "en" : "he");
  const isEnglish = language === "en";
  const isArabic = language === "ar";
  return (
    <section className={styles.study} id="study" dir={isEnglish ? "ltr" : "rtl"}>
      <div className={styles.inner}>
        <h1>{isArabic ? "مركز التعلّم" : isEnglish ? "Study center" : "מרכז הלמידה"}</h1>
        <p className={styles.intro}>{isArabic ? "ثمانية دروس تفاعلية في علم الأحياء التركيبي." : isEnglish ? "Eight lessons in synthetic biology." : "שמונה שיעורים אינטראקטיביים בביולוגיה סינתטית."}</p>
        <ol className={styles.grid}>
          {lessons.map(([hebrewTitle, englishTitle, arabicTitle], index) => (
            <li key={hebrewTitle}>
              <a className={styles.active} href={languageUrl(`/study/${index + 1}`, language)}>
                <span className={styles.number} aria-hidden="true">{index + 1}</span>
                <strong>{isArabic ? arabicTitle : isEnglish ? englishTitle : hebrewTitle}</strong>
                <span className={styles.action} aria-hidden="true">{isEnglish ? "→" : "←"}</span>
              </a>
            </li>
          ))}
        </ol>
        <StudyVideoLibrary key={language} language={language} />
        <div className={styles.moreContent}>
          <a href="https://pop.education.gov.il/tchumey_daat/biologya/chativa-elyona/noseem-nilmadim/" target="_blank" rel="noopener noreferrer">
            {isArabic ? "محتوى إضافي" : isEnglish ? "More content" : "לתכנים נוספים"}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
