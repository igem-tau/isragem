import Head from "next/head";
import s from "@/styles/FieldNotes.module.css";

export default function FieldLayout({ english = true, languageHref, children }) {
  const home = english ? "/field-notes" : "/field-notes?lang=he";
  const study = english ? "/study?lang=en" : "/study";
  return (
    <div className={s.page} lang={english ? "en" : "he"} dir={english ? "ltr" : "rtl"}>
      <Head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Heebo:wght@400;500;600;700;800;900&display=swap" />
      </Head>
      <header className={s.header}>
        <a className={s.brand} href={home}><img src="/isragem-logo-transparent.png" alt="IsraGem" /></a>
        <nav aria-label={english ? "Main navigation" : "ניווט ראשי"}>
          <a href={home + "#competition"}>{english ? "The competition" : "התחרות"}</a>
          <a href={study}>{english ? "Study center" : "מרכז הלמידה"}</a>
          {languageHref && <a href={languageHref} lang={english ? "he" : "en"}>{english ? "עברית" : "English"}</a>}
        </nav>
      </header>
      {children}
      <footer className={s.footer}>
        <a href={home}><img className={s.footerLogo} src="/isragem-logo-transparent.png" alt="IsraGem" /></a>
        <a href="#main">{english ? "Back to top ↑" : "חזרה לראש העמוד ↑"}</a>
      </footer>
    </div>
  );
}
