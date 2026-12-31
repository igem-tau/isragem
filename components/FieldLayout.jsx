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
  return (
    <div className={s.page} lang={language} dir={language === "en" ? "ltr" : "rtl"}>
      <Head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Heebo:wght@400;500;600;700;800;900&family=Cairo:wght@400;500;600;700;800;900&display=swap" />
        <link rel="stylesheet" href="/language-switcher.css" />
        <link rel="stylesheet" href="/study-videos.css" />
        <link rel="stylesheet" href="/back-to-top.css" />
        <link rel="stylesheet" href="/sponsors.css" />
      </Head>
      <header className={s.header}>
        <a className={s.brand} href={home}><img src="/isragem-logo-v3.png" alt="IsraGem" /></a>
        <Sponsors language={language} />
        <nav aria-label={copy.navigation}>
          <a href={home + "#competition"}>{copy.competition}</a>
          <a href={study}>{copy.study}</a>
          <a href={home + "#videos"}>{copy.videos}</a>
          <LanguageSwitcher language={language} />
        </nav>
      </header>
      {children}
      <footer className={s.footer}>
        <a href={home}><img className={s.footerLogo} src="/isragem-logo-v3.png" alt="IsraGem" /></a>
        <Sponsors language={language} />
      </footer>
      <BackToTop language={language} />
    </div>
  );
}
