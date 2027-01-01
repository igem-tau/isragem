import { useRouter } from "next/router";
import { languageUrl, languages, siteCopy } from "./siteLanguage";

export default function LanguageSwitcher({ language }) {
  const router = useRouter();
  return (
    <label className="site-language-switcher" title={siteCopy[language].language}>

      <select aria-label={siteCopy[language].language} value={language} onChange={event => window.location.assign(languageUrl(router.asPath, event.target.value))}>
        {languages.map(item => <option key={item.code} value={item.code} lang={item.code}>{item.shortLabel}</option>)}
      </select>
    </label>
  );
}