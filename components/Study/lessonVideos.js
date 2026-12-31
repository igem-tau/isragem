import { getStudyVideo } from "./studyVideos";

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function videoMarkup(number, language) {
  const video = getStudyVideo(number, language);
  const title = escapeHtml(video.title);
  const fallback = language === "en" ? "Open video" : language === "ar" ? "فتح الفيديو" : "פתיחת הסרטון";
  return `<figure class="site-study-video-block"><figcaption>${title}</figcaption><video class="site-study-video" controls playsinline preload="none" poster="${video.poster}" aria-label="${title}"><source src="${video.src}" type="video/mp4"><a href="${video.src}">${fallback}</a></video></figure>`;
}

function insertInSection(html, id, content, atEnd = false) {
  const tags = /<\/?section\b[^>]*>/gi;
  let match;
  while ((match = tags.exec(html))) {
    if (!match[0].startsWith("</") && new RegExp(`\\bid=["']${id}["']`).test(match[0])) {
      if (!atEnd) return html.slice(0, tags.lastIndex) + content + html.slice(tags.lastIndex);
      let depth = 1;
      while ((match = tags.exec(html))) {
        depth += match[0].startsWith("</") ? -1 : 1;
        if (depth === 0) return html.slice(0, match.index) + content + html.slice(match.index);
      }
      break;
    }
  }
  throw new Error(`Video insertion section not found: ${id}`);
}

export function addLessonVideos(html, number, language) {
  if (!["he", "ar", "en"].includes(language)) return html;
  const firstSection = language !== "ar" && number === 1 ? "part0" : "p1";
  if (number === 1) {
    const comparisonSection = language !== "ar" ? "part2" : "p3";
    return insertInSection(
      insertInSection(html, firstSection, videoMarkup(1, language)),
      comparisonSection,
      videoMarkup(6, language),
      true
    );
  }
  if (number === 2) return insertInSection(html, firstSection, videoMarkup(2, language));
  if (number === 4) return insertInSection(html, firstSection, videoMarkup(3, language));
  if (number === 5) {
    return insertInSection(
      insertInSection(html, firstSection, videoMarkup(4, language)),
      "p2",
      videoMarkup(5, language),
      true
    );
  }
  return html;
}
