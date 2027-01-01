import styles from "@/styles/FieldNotes.module.css";

// Attach the PDF URLs here when the guidelines are ready.
const guidelines = [null, null, null];
const content = {
  he: {
    pending: "קובץ ההנחיות יתווסף בהמשך",
    steps: [
      { title: "בוחרים בעיה", text: "מתחרים בקבוצות של עד חמישה תלמידים, עם החברים לכיתה. יחד בוחנים בעיות אמיתיות מעולמות הביוטק, חוקרים את הרקע המדעי הדרוש להבנת הבעיה ומגבשים פתרון שמשתמש בכלים חדשניים מעולם הביולוגיה הסינתטית, שאליהם תיחשפו במהלך התחרות.", detail: "מה מגדיר פתרון טוב? פתרון ישים, חדשני, בטוח ובעל השפעה משמעותית.", button: "הנחיות ודרישות התחרות" },
      { title: "מצלמים סרטון", text: "לאחר שתגבשו פתרון, מכינים סרטון באורך של עד שתי דקות, שבו מציגים את חברי הקבוצה, את הבעיה שבחרתם ואת הפתרון שהצעתם. זה המקום להיות יצירתיים!", detail: "סרטון טוב מעביר את המסר בצורה ברורה ופשוטה, מתאים לקהל היעד, כולל את הרקע הדרוש להבנתו ושומר על העניין של הצופים.", button: "הנחיות להכנת הסרטון" },
      { title: "מציגים בגמר", text: "הקבוצות שהסרטונים שלהן יענו בצורה הטובה ביותר על הדרישות יעלו לגמר, שיתקיים ב־5.5.27 באוניברסיטת תל אביב. יועצים מהתעשייה, מהאקדמיה וממשרד החינוך יעזרו לכם לפתח את הרעיון ולהציג אותו בפני פאנל השופטים.", detail: "הקבוצה המנצחת תזכה בפרס. עדיין לא נרשמתם? הירשמו והצטרפו לתחרות.", button: "הנחיות לגמר ולשיפוט" },
    ],
  },
  ar: {
    pending: "سيُضاف ملف الإرشادات لاحقًا",
    steps: [
      { title: "اختاروا مشكلة", text: "تتنافسون في فرق تضمّ حتى خمسة طلاب مع زملائكم في الصف. تبحثون معًا في مشكلات حقيقية في مجال التكنولوجيا الحيوية، وتدرسون الخلفية العلمية اللازمة لفهم المشكلة، وتطوّرون حلًّا باستخدام أدوات مبتكرة من علم الأحياء التركيبي ستتعرّفون عليها خلال المسابقة.", detail: "ما الذي يميّز الحلّ الجيّد؟ أن يكون قابلًا للتطبيق، ومبتكرًا، وآمنًا، وذا تأثير ملموس.", button: "إرشادات المسابقة ومتطلّباتها" },
      { title: "أعدّوا فيديو", text: "بعد تطوير الحلّ، أعدّوا فيديو لا تتجاوز مدّته دقيقتين، تعرّفون فيه بأعضاء الفريق وبالمشكلة التي اخترتموها والحلّ الذي تقترحونه. هذه فرصتكم للإبداع!", detail: "ينقل الفيديو الجيّد الرسالة بوضوح وبساطة، ويلائم الجمهور المستهدف، ويشمل الخلفية اللازمة لفهمه، ويحافظ على اهتمام المشاهدين.", button: "إرشادات إعداد الفيديو" },
      { title: "اعرضوا فكرتكم في النهائي", text: "تتأهّل الفرق التي تستوفي فيديوهاتها المتطلّبات بأفضل صورة إلى النهائي، الذي سيُقام في 5.5.27 في جامعة تل أبيب. ويساعدكم مستشارون من الصناعة والجامعات ووزارة التربية والتعليم على تطوير الفكرة وعرضها أمام لجنة التحكيم.", detail: "يحصل الفريق الفائز على جائزة. لم تسجّلوا بعد؟ سجّلوا وانضمّوا إلى المسابقة.", button: "إرشادات النهائي والتحكيم" },
    ],
  },
  en: {
    pending: "The guidelines PDF will be added later",
    steps: [
      { title: "Choose a problem", text: "Compete in teams of up to five students with your classmates. Together, explore real biotechnology problems, research the scientific background needed to understand your chosen problem, and develop a solution using innovative synthetic biology tools introduced during the competition.", detail: "What makes a good solution? It should be feasible, innovative, safe and have a meaningful impact.", button: "Competition guidelines and requirements" },
      { title: "Make a video", text: "Once you have developed a solution, make a video of no more than two minutes introducing your team, the problem you chose and your proposed solution. This is your chance to be creative!", detail: "A good video communicates clearly and simply, suits its intended audience, includes the background needed to understand it and keeps viewers interested.", button: "Video preparation guidelines" },
      { title: "Present at the final", text: "The teams whose videos best meet the requirements will advance to the final on 5.5.27 at Tel Aviv University. Advisors from industry, academia and the Ministry of Education will help you develop your idea and present it to the judging panel.", detail: "The winning team will receive a prize. Haven’t registered yet? Register and join the competition.", button: "Final and judging guidelines" },
    ],
  },
};

export default function ParticipationSteps({ language }) {
  const copy = content[language];
  return (
    <ol>
      {copy.steps.map((step, index) => (
        <li key={index}>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
          <p className={styles.stepDetail}>{step.detail}</p>
          {guidelines[index] ? (
            <a className={styles.guidelinesButton} href={guidelines[index]} target="_blank" rel="noopener noreferrer">{step.button}</a>
          ) : (
            <button className={styles.guidelinesButton} type="button" disabled title={copy.pending}>{step.button}</button>
          )}
        </li>
      ))}
    </ol>
  );
}