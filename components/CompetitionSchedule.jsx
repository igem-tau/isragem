import { useEffect, useState } from "react";
import styles from "./CompetitionSchedule.module.css";

// No event time was supplied, so count down to the start of 5 May in Israel.
export const finalEventTime = Date.parse("2027-05-05T00:00:00+03:00");

export function getRemainingTime(now) {
  let seconds = Math.max(0, Math.floor((finalEventTime - now) / 1000));
  const days = Math.floor(seconds / 86400);
  seconds %= 86400;
  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  return { days, hours, minutes: Math.floor(seconds / 60), seconds: seconds % 60 };
}

const translations = {
  he: {
    title: "עד אירוע הגמר",
    units: ["ימים", "שעות", "דקות", "שניות"],
    dates: ["פתיחת התחרות", "הגשת הסרטונים", "אירוע הגמר"],
    label: "מועדי התחרות",
    finished: "הספירה הסתיימה",
  },
  en: {
    title: "Until the final event",
    units: ["Days", "Hours", "Minutes", "Seconds"],
    dates: ["Competition opens", "Video submission deadline", "Final event"],
    label: "Competition dates",
    finished: "Countdown complete",
  },
  ar: {
    title: "الوقت المتبقّي حتى النهائي",
    units: ["أيام", "ساعات", "دقائق", "ثوانٍ"],
    dates: ["انطلاق المسابقة", "الموعد النهائي لتسليم الفيديوهات", "الحدث النهائي"],
    label: "مواعيد المسابقة",
    finished: "انتهى العدّ التنازلي",
  },
};

const milestones = [
  { date: "2027-01-03", display: "3.1.27" },
  { date: "2027-04-22", display: "22.4.27" },
  { date: "2027-05-05", display: "5.5.27" },
];

export default function CompetitionSchedule({ language }) {
  const copy = translations[language];
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const update = () => setRemaining(getRemainingTime(Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const values = remaining ? Object.values(remaining) : ["--", "--", "--", "--"];
  const finished = remaining && values.every(value => value === 0);

  return (
    <div>
      <section className={styles.countdown} aria-labelledby="countdown-title">
        <h2 id="countdown-title" className={styles.title}>{copy.title}</h2>
        <div className={styles.units} dir="ltr" role="timer" aria-live="off" aria-labelledby="countdown-title">
          {copy.units.map((unit, index) => (
            <div key={unit}>
              <span className={styles.value}>{String(values[index]).padStart(index === 0 ? 1 : 2, "0")}</span>
              <span className={styles.unit}>{unit}</span>
            </div>
          ))}
        </div>
        {finished && <p>{copy.finished}</p>}
      </section>
      <section className={styles.timeline} aria-label={copy.label} id="dates">
        {milestones.map((milestone, index) => (
          <div key={milestone.date} className={styles.milestone}>
            <time dateTime={milestone.date} dir="ltr">{milestone.display}</time>
            <span>{copy.dates[index]}</span>
          </div>
        ))}
      </section>
    </div>
  );
}
