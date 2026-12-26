import Head from "next/head";
import Study from "@/components/Study";
import FieldLayout from "@/components/FieldLayout";
import { resolveLanguage, siteCopy } from "@/components/siteLanguage";

export function getServerSideProps({ query }) {
  return { props: { language: resolveLanguage(query.lang, "he") } };
}

export default function StudyPage({ language }) {
  return (
    <FieldLayout language={language}>
      <Head><title>{siteCopy[language].study} | IsraGem</title></Head>
      <main id="main"><Study language={language} /></main>
    </FieldLayout>
  );
}
