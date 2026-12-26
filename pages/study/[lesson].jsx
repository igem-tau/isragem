import { readFile } from "fs/promises";
import path from "path";
import { lessons } from "@/components/Study";
import { resolveLanguage } from "@/components/siteLanguage";
import { renderLessonDocument } from "@/components/Study/lessonDocument";

export async function getServerSideProps({ params, query, res }) {
  const number = Number(params.lesson);
  if (!Number.isInteger(number) || String(number) !== params.lesson || number < 1 || number > lessons.length) {
    return { notFound: true };
  }

  const language = resolveLanguage(query.lang, "he");
  const file = path.join(process.cwd(), "public", "lessons", `lesson-${number}-${language}.html`);
  const source = await readFile(file, "utf8");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.end(renderLessonDocument(source, number, lessons.length, language));
  return { props: {} };
}

export default function LessonPage() {
  return null;
}
