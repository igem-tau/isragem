import Script from "next/script";

const labels = {
  he: "חזרה לראש העמוד",
  en: "Back to top",
  ar: "العودة إلى أعلى الصفحة",
};

export default function BackToTop({ language }) {
  return (
    <>
      <button type="button" className="site-back-to-top" data-back-to-top hidden aria-label={labels[language]} title={labels[language]}>
        <span aria-hidden="true">↑</span>
      </button>
      <Script src="/back-to-top.js" strategy="afterInteractive" onReady={() => window.dispatchEvent(new Event("scroll"))} />
    </>
  );
}
