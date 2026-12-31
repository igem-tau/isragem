const videoTitles = {
  en: [
    "The world of synthetic biology (Hebrew)",
    "Decoding the code of life (Hebrew)",
    "Editing the code of life (Hebrew)",
    "Programming living cells (Hebrew)",
    "Biosensors (Hebrew)",
    "Bacteria: enemy or solution? (Hebrew)",
    "iSRAGeM: turning ideas into reality (Hebrew)",
  ],
  he: [
    "עולם הביולוגיה הסינתטית",
    "פענוח הקוד של החיים",
    "עריכת הקוד של החיים",
    "תכנות תאים חיים",
    "חיישנים ביולוגיים",
    "חיידקים: אויב או פתרון?",
    "iSRAGeM: להפוך רעיונות למציאות",
  ],
  ar: [
    "عالم البيولوجيا التركيبية",
    "فك شفرة الحياة",
    "تعديل شفرة الحياة",
    "برمجة الخلايا الحية",
    "المستشعرات الحيوية",
    "البكتيريا: عدو أم حل؟",
    "iSRAGeM: تحويل الأفكار لواقع",
  ],
};

const durations = {
  he: [208, 271, 308, 431, 209, 191, 274],
  ar: [264, 345, 291, 407, 351, 384, 284],
};

export function getStudyVideo(number, language) {
  const title = videoTitles[language]?.[number - 1];
  if (!title) return null;
  const recordingLanguage = language === "en" ? "he" : language;
  const seconds = durations[recordingLanguage][number - 1];
  return {
    number,
    title,
    src: `/study-videos/${recordingLanguage}${number}.mp4`,
    poster: `/study-videos/${recordingLanguage}${number}.jpg`,
    duration: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`,
  };
}

export function getStudyVideos(language) {
  return Array.from({ length: 7 }, (_, index) => getStudyVideo(index + 1, language)).filter(Boolean);
}
