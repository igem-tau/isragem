import { getStudyVideo } from "./studyVideos";

export default function StudyVideo({ number, language }) {
  const video = getStudyVideo(number, language);
  if (!video) return null;

  function pauseOtherVideos(event) {
    document.querySelectorAll("video.site-study-video").forEach(player => {
      if (player !== event.currentTarget) player.pause();
    });
  }

  return (
    <figure className="site-study-video-block">
      <figcaption>{video.title}</figcaption>
      <video
        key={video.src}
        className="site-study-video"
        controls
        playsInline
        preload="none"
        poster={video.poster}
        aria-label={video.title}
        onPlay={pauseOtherVideos}
      >
        <source src={video.src} type="video/mp4" />
        <a href={video.src}>{language === "en" ? "Open video" : language === "ar" ? "فتح الفيديو" : "פתיחת הסרטון"}</a>
      </video>
    </figure>
  );
}
