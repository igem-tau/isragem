import { useEffect, useState } from "react";
import { arabicHome } from "./arabicHome";
import styles from "./PhotoCarousel.module.css";

const photos = [
  ["/isragem-photo-1-enhanced.webp", "Students attending a group presentation", "תלמידים משתתפים במפגש קבוצתי"],
  ["/isragem-photo-2-enhanced.webp", "Students and mentors discussing a project", "תלמידים ומנחים דנים בפרויקט"],
  ["/isragem-photo-3-enhanced.webp", "A group discussing their work around a laptop", "קבוצה דנה בעבודתה סביב מחשב נייד"],
  ["/isragem-photo-4-enhanced.webp", "A group posing together at the event", "קבוצה מצטלמת יחד באירוע"],
];

export default function PhotoCarousel({ hebrew, language: selectedLanguage }) {
  const language = selectedLanguage || (hebrew ? "he" : "en");
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const t = (english, translation) => {
    if (language === "he") return translation;
    if (language === "ar") {
      if (english.startsWith("Photo ")) return english.replace(/Photo (\d+) of 4/, "الصورة $1 من 4");
      if (english.startsWith("Show photo ")) return english.replace("Show photo ", "عرض الصورة ");
      return arabicHome[english] || english;
    }
    return english;
  };

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!motion.matches);
    const update = () => setPlaying(!motion.matches);
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || hovered || focused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive(index => (index + 1) % photos.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [playing, hovered, focused, active]);

  function choose(index) {
    setActive((index + photos.length) % photos.length);
    setPlaying(false);
  }

  return (
    <section
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={t("Photos from IsraGem", "תמונות מישראג׳ם")}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className={styles.photos} aria-live={playing ? "off" : "polite"}>
        {photos.map(([source, english, translation], index) => (
          <div key={source} hidden={index !== active} role="group" aria-roledescription="slide" aria-label={t(`Photo ${index + 1} of 4`, `תמונה ${index + 1} מתוך 4`)}>
            <img src={source} alt={t(english, translation)} loading={index === 0 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
      <div className={styles.controls} dir="ltr">
        <div className={styles.dots}>
          {photos.map(([source], index) => (
            <button key={source} type="button" onClick={() => choose(index)} aria-label={t(`Show photo ${index + 1}`, `הצגת תמונה ${index + 1}`)} aria-current={index === active ? "true" : undefined}>
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
