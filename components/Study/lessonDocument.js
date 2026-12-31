import { renderSponsors } from "@/components/sponsorData";
import { addLessonVideos } from "./lessonVideos";
﻿import { globeIcon, languages, languageUrl, resolveLanguage, siteCopy } from "@/components/siteLanguage";

// Keep each supplied lesson and its exercise scripts in the same document.
export function renderLessonDocument(html, number, count, selectedLanguage = "he") {
  const language = resolveLanguage(selectedLanguage, "he");
  const copy = siteCopy[language];
  const home = languageUrl("/field-notes", language);
  const study = languageUrl("/study", language);
  const page = `/study/${number}`;
  const partners = renderSponsors(language);
  const logo = '<img src="/isragem-logo-v3.png" alt="IsraGem">';
  const previous = number > 1 ? `<a href="${languageUrl(`/study/${number - 1}`, language)}">${copy.previous}</a>` : "";
  const next = number < count ? `<a href="${languageUrl(`/study/${number + 1}`, language)}">${copy.next}</a>` : "";
  const links = `<div class="site-lesson-links" role="navigation" aria-label="${copy.lessonNavigation}"><a href="${study}">${copy.all}</a>${previous}${next}</div>`;
  const options = languages.map(item => `<option value="${languageUrl(page, item.code)}" lang="${item.code}"${language === item.code ? " selected" : ""}>${item.label}</option>`).join("");
  const switcher = `<label class="site-language-switcher"><span aria-hidden="true">${globeIcon}</span><select aria-label="${copy.language}" onchange="window.location.assign(this.value)">${options}</select></label>`;
  const header = `<div id="site-top" class="site-lesson-bar" role="banner"><a href="${home}">${logo}</a>${partners}<div role="navigation" aria-label="${copy.navigation}"><a href="${home}#competition">${copy.competition}</a><a href="${study}">${copy.study}</a>${switcher}</div></div>`;
  const footer = `<div class="site-lesson-bar" role="contentinfo"><a href="${home}">${logo}</a>${partners}</div>`;
  const backLabel = { he: "חזרה לראש העמוד", en: "Back to top", ar: "العودة إلى أعلى الصفحة" }[language];
  const backButton = `<button type="button" class="site-back-to-top" data-back-to-top hidden aria-label="${backLabel}" title="${backLabel}"><span aria-hidden="true">↑</span></button><script src="/back-to-top.js"></script>`;
  const assets = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800;900&family=Cairo:wght@400;500;600;700;800;900&display=swap"><link rel="icon" href="/favicon-isragem.png" type="image/png"><link rel="stylesheet" href="/study-lesson-shell.css"><link rel="stylesheet" href="/study-videos.css"><link rel="stylesheet" href="/language-switcher.css"><link rel="stylesheet" href="/back-to-top.css"><link rel="stylesheet" href="/sponsors.css">';
  return addLessonVideos(html, number, language)
    .replace(/<nav class="isragem-lesson-nav"[^>]*>[\s\S]*?<\/nav>/g, "")
    .replaceAll("ביולוגיה לכיתה י׳", "ביולוגיה")
    .replaceAll(" לכיתה י׳", "")
    .replace("</head>", assets + "</head>")
    .replace(/<body\b[^>]*>/i, match => match.replace(/>$/, ` data-lesson="${number}">`) + header + links)
    .replace(/<\/body>/i, links + footer + backButton + '<script src="/study-video-behavior.js"></script></body>');
}
