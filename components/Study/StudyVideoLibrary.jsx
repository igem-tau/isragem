import { useState } from "react";
import { getStudyVideos } from "./studyVideos";
import StudyVideo from "./StudyVideo";

export default function StudyVideoLibrary({ language }) {
  const videos = getStudyVideos(language);
  const [selected, setSelected] = useState(1);
  if (!videos.length) return null;
  return (
    <section className="site-study-video-library" aria-labelledby="learning-videos-title" id="learning-videos">
      <h2 id="learning-videos-title">{language === "en" ? "Learning videos" : language === "ar" ? "فيديوهات تعليمية" : "סרטוני הלמידה"}</h2>
      <div className="site-study-video-library-grid">
        <ol className="site-study-video-playlist">
          {videos.map(video => (
            <li key={video.number}>
              <button type="button" aria-pressed={selected === video.number} onClick={() => setSelected(video.number)}>
                <span>{video.title}</span>
                <small dir="ltr">{video.duration}</small>
              </button>
            </li>
          ))}
        </ol>
        <StudyVideo number={selected} language={language} />
      </div>
    </section>
  );
}
