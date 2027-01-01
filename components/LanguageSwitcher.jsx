import { useRouter } from "next/router";
import { languageUrl, languages, siteCopy } from "./siteLanguage";

export default function LanguageSwitcher({ language }) {
  const router = useRouter();
  const selected = languages.find(item => item.code === language);
  return (
    <details className="site-language-menu">
      <summary aria-label={siteCopy[language].language} title={selected.label}>
        <span>{language === "en" ? "EN" : selected.shortLabel}</span>
        <span className="site-language-chevron" aria-hidden="true" />
      </summary>
      <div className="site-language-popover" role="group" aria-label={siteCopy[language].language}>
        {languages.map(item => (
          <a key={item.code} href={languageUrl(router.asPath, item.code)} lang={item.code} hrefLang={item.code} aria-current={language === item.code ? "true" : undefined}>
            <span>{item.label}</span><span aria-hidden="true">{language === item.code ? "✓" : ""}</span>
          </a>
        ))}
      </div>
    </details>
  );
}