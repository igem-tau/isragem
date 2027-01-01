export const languages = [
  { code: "he", label: "עברית", shortLabel: "עב" },
  { code: "ar", label: "العربية", shortLabel: "عر" },
  { code: "en", label: "English", shortLabel: "en" },
];

export function resolveLanguage(value, fallback = "en") {
  return languages.some(language => language.code === value) ? value : fallback;
}

export function languageUrl(path, language) {
  const url = new URL(path, "https://isragem.local");
  url.searchParams.set("lang", language);
  return url.pathname + url.search + url.hash;
}

export const siteCopy = {
  en: { contact: "Contact", navigation: "Main navigation", competition: "The competition", study: "Study center", videos: "Example videos", top: "Back to top ↑", language: "Language", all: "All lessons", previous: "Previous lesson", next: "Next lesson", lessonNavigation: "Lesson navigation" },
  he: { contact: "יצירת קשר", navigation: "ניווט ראשי", competition: "התחרות", study: "מרכז הלמידה", videos: "סרטוני דוגמה", top: "חזרה לראש העמוד ↑", language: "שפה", all: "כל השיעורים", previous: "לשיעור הקודם", next: "לשיעור הבא", lessonNavigation: "ניווט בין שיעורים" },
  ar: { contact: "تواصلوا معنا", navigation: "التنقّل الرئيسي", competition: "المسابقة", study: "مركز التعلّم", videos: "فيديوهات نموذجية", top: "العودة إلى أعلى الصفحة ↑", language: "اللغة", all: "جميع الدروس", previous: "الدرس السابق", next: "الدرس التالي", lessonNavigation: "التنقّل بين الدروس" },
};

export const globeIcon = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>';
