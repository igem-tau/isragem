import Head from "next/head";
import s from "@/styles/Mock.module.css";

export function Brand() {
  return (
    <img className={s.logo} src="/isragem-logo-blue-transparent.png" alt="" />
  );
}

const resources = [
  "1unqdCcZ4eZD0R8_qd_7g8mSOYZgnfIji",
  "1h0u4qJjihVmpmthuHIWm06YnrMDzwsNm",
  "1teBHN60-rWZKoGXE_xrUnVEnqkNsXiaW",
];

export function getServerSideProps({ query }) {
  return { props: { en: query.lang === "en" } };
}

export default function Mock({ en }) {
  const t = (he, english) => en ? english : he;
  const steps = [
    [t("בוחרים אתגר", "Find a challenge"),
     t("מרכיבים צוות של עד חמישה תלמידים, בוחרים בעיה שמעסיקה אתכם וחוקרים איך ביולוגיה סינתטית יכולה לעזור.",
       "Form a team of up to five classmates. Choose a problem you care about and explore how synthetic biology could help."),
     t("דרישות התחרות", "Competition guide")],
    [t("מצלמים סרטון", "Pitch your idea"),
     t("בשתי דקות בלבד, הציגו את הצוות, הסבירו מה הבעיה והראו איך הרעיון שלכם יכול לפתור אותה.",
       "Introduce your team, explain the problem and show how your idea could solve it in a two-minute video."),
     t("מדריך לצילום", "Video guide")],
    [t("מציגים בגמר", "Meet the judges"),
     t("הצוותים שיעלו לגמר יפגשו מומחים באוניברסיטת תל אביב, ישפרו את הרעיון ויציגו אותו בפני השופטים.",
       "Finalists work with mentors at Tel Aviv University to refine their ideas before presenting them to the judges."),
     t("קריטריונים לשיפוט", "Judging criteria")],
  ];
  const form = t("1y35NnIsmjgR_0ROrB5glcK9fhsRZxiC_QZ8a3q4A76I", "1AuCYkwi5EJrHU66xAenE0isTJoIsD4E5BVqGJ2Efx1k");
  const register = "https://docs.google.com/forms/d/" + form + "/viewform";
  const arrow = t("←", "→");
  const how = t("איך משתתפים?", "How it works");
  const schedule = t("תאריכים חשובים", "Key dates");
  const examples = t("סרטוני דוגמה", "Past projects");

  return (
    <div className={s.page} dir={t("rtl","ltr")} lang={t("he","en")} id="top">
      <Head><title>IsraGem | {t("תחרות הביולוגיה הסינתטית", "Synthetic Biology Competition")}</title></Head>
      <a className={s.skip} href="#main">{t("דילוג לתוכן", "Skip to content")}</a>
      <div className={s.headerBar}><header className={s.wrap}>
        <a href="#top" aria-label="IsraGem"><Brand /></a>
        <nav>
          <a href="#dates">{schedule}</a>
          <a href="#about">{t("על התחרות", "About")}</a>
          <a href="#steps">{how}</a>
          <a href={t("/study","/study?lang=en")}>{t("מרכז הלמידה", "Study center")}</a>
          <a href="#projects">{examples}</a>
        </nav>
        <a href={t("/?lang=en","/")} className={s.lang}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>
          </svg>{t("EN","עברית")}
        </a>
        <a className={s.small} href={register}>{t("להרשמה","Register")}</a>
      </header></div>
      <main id="main">
        <div className={s.sky}>
          <section className={s.wrap}>
            <div>
              <h1>{t("מגלים ביולוגיה","Explore synthetic")}<br/><b>{t("סינתטית ביחד","biology together")}</b></h1>
              <p>{t("ישראג׳ם היא תחרות ביולוגיה סינתטית לתלמידי תיכון. עובדים בצוותים, חוקרים בעיה אמיתית ומפתחים פתרון יצירתי בעזרת כלים מעולם הביולוגיה.",
                "IsraGem is a synthetic biology competition for high school students. Work in teams, investigate a real-world problem and develop a creative solution using biology.")}</p>
              <div className={s.actions}>
                <a href={register} className={s.cta}>{t("רישום צוות","Register a team")} <span>{arrow}</span></a>
                <a className={s.heroSecondary} href="#about">{t("על התחרות","About the competition")} ↓</a>
                <a href={t("/study","/study?lang=en")}>{t("מרכז הלמידה", "Study center")} ↗</a>
              </div>
            </div>
          </section>
        </div>
        <div className={s.wrap}>
          <section className={s.dates} id="dates" aria-label={schedule}>
            <div><strong>05.05.2027</strong><div><h3>{t("אירוע התחרות", "Competition event")}</h3></div></div>
          </section>
        </div>
        <section className={s.about} id="about">
          <div className={s.wrap + " " + s.aboutInner}>
            <div>
              <h2>{t("לומדים לחקור. מעזים לשאול. פועלים ביחד.", "Explore ideas. Ask questions. Work together.")}</h2>
            </div>
            <div>
              <p>{t("ישראג׳ם מביאה את עולם הביולוגיה הסינתטית לתלמידי תיכון. במהלך התחרות צוותים בוחרים אתגר, לומדים את המדע שמאחוריו ומציעים פתרון משלהם.", "IsraGem introduces high school students to synthetic biology. Teams choose a challenge, explore the science behind it and propose a solution of their own.")}</p>
              <p>{t("לאורך הדרך תתנסו בחשיבה מדעית, בעבודת צוות ובהצגת רעיונות לקהל.", "Along the way, students practice scientific thinking, teamwork and communicating ideas to an audience.")}</p>
              <a href="#steps" className={s.textLink}>{how} {arrow}</a>
            </div>
          </div>
        </section>
        <div className={s.wrap}>
          <section id="steps" className={s.steps}>
            <h2>{how}</h2>
            <div className={s.grid}>
              {steps.map(([title,copy,link],i) => (
                <article key={title}>
                  <strong>0{i+1}</strong><h3>{title}</h3><p>{copy}</p>
                  <a href={"https://drive.google.com/file/d/"+resources[i]+"/view"}>{link} {arrow}</a>
                </article>
              ))}
            </div>
          </section>
        </div>
        <section className={s.learning}>
          <div className={s.wrap + " " + s.learningInner}>
            <div className={s.learningMark} aria-hidden="true"><span>8</span><small>{t("שיעורים", "LESSONS")}</small></div>
            <div>
              <h2>{t("הצעד הראשון מתחיל בלמידה", "Start exploring the science")}</h2>
              <p>{t("שמונה שיעורים אינטראקטיביים שיעזרו לכם להכיר מושגים וכלים בביולוגיה סינתטית.", "Eight interactive lessons introduce concepts and tools in synthetic biology. Lessons are available in Hebrew.")}</p>
              <a className={s.learningButton} href={t("/study","/study?lang=en")}>{t("למרכז הלמידה","Explore the study center")} {arrow}</a>
            </div>
          </div>
        </section>
        <div className={s.wrap}>
          <section id="projects" className={s.projects}>
            <h2>{examples} · 2025</h2>
            <div className={s.videoGrid}>
              {["1cnAvtam7dckdiPY54zfYnxF3brCiWAMy","1LVEdWSlsXRD9S20gqd7tsAKwu7Eww8bH"].map((id,i) =>
                <article key={id}>
                  <h3>{t("סרטון לדוגמה", "Example video")} {i+1}</h3>
                  <iframe src={"https://drive.google.com/file/d/"+id+"/preview"} title={t("סרטון לדוגמה", "Example video") + " " + (i+1)} allow="autoplay; fullscreen" allowFullScreen loading="lazy" />
                </article>)}
            </div>
          </section>
        </div>
      </main>
      <footer className={s.siteFooter}>
        <div className={s.wrap + " " + s.footerInner}>
          <div><Brand /></div>
          <div><a href="#about">{t("על התחרות", "About")}</a><a href="#steps">{how}</a><a href={t("/study","/study?lang=en")}>{t("מרכז הלמידה", "Study center")}</a></div>
          <div><strong>{t("צוות iGEM אוניברסיטת תל אביב", "Tel Aviv University iGEM Team")}</strong><a href={register}>{t("להרשמה","Register")}</a></div>
        </div>
      </footer>
    </div>
  );
}
