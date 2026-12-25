// Keep the supplied document and its exercise scripts in the same DOM.
export function renderLessonDocument(html, number, count, english = false) {
  const t = (hebrew, translation) => english ? translation : hebrew;
  const query = english ? "?lang=en" : "";
  const study = "/study" + query;
  const language = `/study/${number}${english ? "" : "?lang=en"}`;
  const home = english ? "/field-notes" : "/field-notes?lang=he";
  const logo = '<img src="/isragem-logo-transparent.png" alt="IsraGem">';
  const previous = number > 1 ? `<a href="/study/${number - 1}${query}">${t("לשיעור הקודם", "Previous lesson")}</a>` : "";
  const next = number < count ? `<a href="/study/${number + 1}${query}">${t("לשיעור הבא", "Next lesson")}</a>` : "";
  const links = `<div class="site-lesson-links" role="navigation" aria-label="${t("ניווט בין שיעורים", "Lesson navigation")}"><a href="${study}">${t("כל השיעורים", "All lessons")}</a>${previous}${next}</div>`;
  const header = `<div id="site-top" class="site-lesson-bar" role="banner"><a href="${home}">${logo}</a><div role="navigation" aria-label="${t("ניווט ראשי", "Main navigation")}"><a href="${home}#competition">${t("התחרות", "The competition")}</a><a href="${study}">${t("מרכז הלמידה", "Study center")}</a><a lang="${t("en", "he")}" href="${language}">${t("English", "עברית")}</a></div></div>`;
  const footer = `<div class="site-lesson-bar" role="contentinfo"><a href="${home}">${logo}</a><a href="#site-top">${t("חזרה לראש העמוד ↑", "Back to top ↑")}</a></div>`;
  return html
    .replace(/<nav class="isragem-lesson-nav"[^>]*>[\s\S]*?<\/nav>/g, "")
    .replaceAll("ביולוגיה לכיתה י׳", "ביולוגיה")
    .replaceAll(" לכיתה י׳", "")
    .replace("</head>", '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;600;700;800;900&display=swap"></head>')
    .replace("</head>", '<link rel="stylesheet" href="/study-lesson-shell.css"></head>')
    .replace(/<body\b[^>]*>/i, match => match + header + links)
    .replace(/<\/body>/i, links + footer + "</body>");
}
