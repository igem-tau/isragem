import Head from "next/head";
import Sponsors from "./Sponsors";
import BackToTop from "./BackToTop";
import LanguageSwitcher from "./LanguageSwitcher";
import { languageUrl, siteCopy } from "./siteLanguage";
import s from "@/styles/FieldNotes.module.css";

export default function FieldLayout({ english = true, language: selectedLanguage, children }) {
  const language = selectedLanguage || (english ? "en" : "he");
  const home = languageUrl("/field-notes", language);
  const study = languageUrl("/study", language);
  const copy = siteCopy[language];
  const gameLabel = { he: "משחק", en: "Game", ar: "لعبة" }[language];
  return (
    <div className={s.page} lang={language} dir={language === "en" ? "ltr" : "rtl"}>
      <Head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Heebo:wght@400;500;600;700;800;900&family=Cairo:wght@400;500;600;700;800;900&display=swap" />
        <link rel="stylesheet" href="/language-switcher.css?v=pillmenu1" />
        <link rel="stylesheet" href="/study-videos.css" />
        <link rel="stylesheet" href="/back-to-top.css" />
        <link rel="stylesheet" href="/sponsors.css" />
      </Head>
      <header className={s.header}>
        <a className={s.brand} href={home}><img src="/isragem-logo-blue-transparent.png" alt="IsraGem" /></a>
        <Sponsors language={language} />
        <nav aria-label={copy.navigation}>

          <a className={s.studyNav} href={study}>{copy.study}</a>
          <a className={s.gameNav} href="https://wildtypeil.netlify.app/" target="_blank" rel="noopener noreferrer">{gameLabel}</a>

          <LanguageSwitcher language={language} />
        </nav>
      </header>
      {children}
      <footer className={s.footer}>
        <a href={home}><img className={s.footerLogo} src="/isragem-logo-blue-transparent.png" alt="IsraGem" /></a>
        <a className={s.footerContact} href="mailto:igem.tau.official@gmail.com"><span>{copy.contact}</span><bdi>igem.tau.official@gmail.com</bdi></a>
        <Sponsors language={language} />
      </footer>
      <BackToTop language={language} />
    </div>
  );
}
