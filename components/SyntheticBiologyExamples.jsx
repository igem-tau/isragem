import { useEffect, useState } from "react";
import styles from "@/styles/FieldNotes.module.css";

const copy = {
  he: {
    heading: "ביולוגיה סינתטית בפעולה",
    titles: ["Colorifix — צבעים בעזרת ביולוגיה סינתטית", "פרופ׳ עודד שוסיוב — ייצור חלבונים בצמחים"],
    descriptions: ["Colorifix צמחה מפרויקט iGEM לחברה המפתחת תהליכי צביעה לתעשיית הטקסטיל. הסרטון מציג כיצד אפשר להשתמש בביולוגיה סינתטית כדי לייצר צבעים בתהליך ידידותי יותר לסביבה.", "פרופ׳ עודד שוסיוב מהפקולטה לחקלאות באוניברסיטה העברית מציג שימוש בכלים של ביולוגיה סינתטית לייצור חלבונים שמקורם בבעלי חיים בתוך צמחים, למגוון יישומים בתעשייה."],
  },
  ar: {
    heading: "علم الأحياء التركيبي في التطبيق",
    titles: ["Colorifix — إنتاج الأصباغ باستخدام علم الأحياء التركيبي", "البروفيسور عوديد شوسيوف — إنتاج البروتينات في النباتات"],
    descriptions: ["انطلقت Colorifix من مشروع في مسابقة iGEM لتصبح شركة تطوّر عمليات صباغة لصناعة النسيج. يعرض الفيديو كيف يمكن استخدام علم الأحياء التركيبي لإنتاج الأصباغ بعملية أكثر مراعاةً للبيئة.", "يعرض البروفيسور عوديد شوسيوف من كلية الزراعة في الجامعة العبرية استخدام أدوات علم الأحياء التركيبي لإنتاج بروتينات ذات أصل حيواني داخل النباتات، لتطبيقات صناعية متنوّعة."],
  },
  en: {
    heading: "Synthetic biology in action",
    titles: ["Colorifix — dyeing with synthetic biology", "Prof. Oded Shoseyov — producing proteins in plants"],
    descriptions: ["Colorifix grew from an iGEM project into a company developing dyeing processes for the textile industry. This video shows how synthetic biology can be used to produce colours through a more environmentally friendly process.", "Prof. Oded Shoseyov of the Hebrew University’s Faculty of Agriculture demonstrates how synthetic biology tools can produce proteins of animal origin in plants for a range of industrial applications."],
  },
};
const videos = ["https://player.vimeo.com/video/622253519", "https://www.youtube.com/embed/oorrsuCMIRc?start=590&feature=oembed"];

export default function SyntheticBiologyExamples({ language }) {
  const text = copy[language];
  const [odedSource, setOdedSource] = useState(videos[1]);
  useEffect(() => {
    // YouTube rejects numeric loopback referrers for this video.
    if (window.location.hostname === "127.0.0.1") {
      const localPlayer = new URL("/oded-video.html", window.location.origin);
      localPlayer.hostname = "localhost";
      setOdedSource(localPlayer.href);
    }
  }, []);
  return (
    <section className={styles.biologyExamples} aria-labelledby="biology-examples-title">
      <h2 id="biology-examples-title">{text.heading}</h2>
      <div className={styles.videoGrid}>
        {videos.map((src, index) => (
          <figure key={src}>
            <iframe src={index === 1 ? odedSource : src} title={text.titles[index]} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowFullScreen />
            <figcaption>
              <h3>{text.titles[index]}</h3>
              <p>{text.descriptions[index]}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}