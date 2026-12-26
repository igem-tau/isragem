import { useRouter } from "next/router";
import { globeIcon, languageUrl, languages, siteCopy } from "./siteLanguage";

export default function LanguageSwitcher({ language }) {
  const router = useRouter();
  return (
    <label className="site-language-switcher">
      <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: globeIcon }} />
      <select
        aria-label={siteCopy[language].language}
        value={language}
        onChange={event => window.location.assign(languageUrl(router.asPath, event.target.value))}
      >
        {languages.map(item => <option key={item.code} value={item.code} lang={item.code}>{item.label}</option>)}
      </select>
    </label>
  );
}
