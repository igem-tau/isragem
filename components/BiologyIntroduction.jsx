import styles from "@/styles/FieldNotes.module.css";

const content = {
  he: {
    biologyTitle: "מהי ביולוגיה סינתטית?",
    biology: "ביולוגיה סינתטית היא תחום רב־תחומי המשלב את מדעי החיים עם הנדסה ומדעי המחשב. התחום מחבר רעיונות ועקרונות מעולמות אלה כדי לתכנן ולבנות רכיבים ומערכות ביולוגיות בעלי תכונות ותפקידים שאינם קיימים בטבע. בעזרת טכנולוגיות מתקדמות, חוקרים משנים מערכות חיות ומפתחים יישומים במגוון תחומים: בריאות, חקלאות, מזון, סביבה, חומרים וביטחון.",
    igemTitle: "מ־iGEM לישראג׳ם",
    igem: "iGEM היא תחרות בינלאומית בביולוגיה סינתטית, שבה צוותי סטודנטים מאוניברסיטאות ברחבי העולם מפתחים פרויקטי מחקר לפתרון בעיות אמיתיות ומציגים את עבודתם. תחרות ישראג׳ם, שמארגנת קבוצת iGEM מאוניברסיטת תל אביב, מביאה את החוויה לתלמידי תיכון מכל מגמות הלימוד בישראל: להכיר את התחום, לחקור בעיה ולפתח רעיון לפתרון ביולוגי.",
    label: "ביולוגיה סינתטית ו־iGEM",
  },
  ar: {
    biologyTitle: "ما هو علم الأحياء التركيبي؟",
    biology: "علم الأحياء التركيبي مجال متعدّد التخصّصات يجمع بين علوم الحياة والهندسة وعلوم الحاسوب. ويربط بين أفكار ومبادئ من هذه المجالات لتصميم وبناء مكوّنات وأنظمة بيولوجية ذات خصائص ووظائف غير موجودة في الطبيعة. وباستخدام تقنيات متقدّمة، يعدّل الباحثون أنظمة حيّة ويطوّرون تطبيقات في مجالات متنوّعة، منها الصحة والزراعة والغذاء والبيئة والمواد والأمن.",
    igemTitle: "من iGEM إلى إسراجيم",
    igem: "iGEM هي مسابقة دولية في علم الأحياء التركيبي، تطوّر فيها فرق طلابية من جامعات حول العالم مشاريع بحثية لحلّ مشكلات حقيقية وتعرض أعمالها. وتنقل مسابقة إسراجيم، التي ينظّمها فريق iGEM من جامعة تل أبيب، هذه التجربة إلى طلاب المرحلة الثانوية من جميع المسارات الدراسية في إسرائيل، ليتعرّفوا على المجال ويبحثوا في مشكلة ويطوّروا فكرة لحلّ بيولوجي.",
    label: "علم الأحياء التركيبي وiGEM",
  },
  en: {
    biologyTitle: "What is synthetic biology?",
    biology: "Synthetic biology is an interdisciplinary field combining life sciences with engineering and computer science. It brings together ideas and principles from these fields to design and build biological components and systems with properties and functions not found in nature. Using advanced technologies, researchers modify living systems and develop applications across health, agriculture, food, the environment, materials and security.",
    igemTitle: "From iGEM to IsraGem",
    igem: "iGEM is an international synthetic biology competition in which university student teams from around the world develop research projects to address real problems and present their work. Organised by Tel Aviv University’s iGEM team, IsraGem brings this experience to high school students across Israel, from all study tracks: exploring the field, investigating a problem and developing an idea for a biological solution.",
    label: "Synthetic biology and iGEM",
  },
};

export default function BiologyIntroduction({ language }) {
  const copy = content[language];
  return (
    <section className={styles.biologyIntroduction} aria-label={copy.label}>
      <article>
        <h2>{copy.biologyTitle}</h2>
        <p>{copy.biology}</p>
      </article>
      <article>
        <h2>{copy.igemTitle}</h2>
        <p>{copy.igem}</p>
      </article>
    </section>
  );
}