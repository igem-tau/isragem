import Head from "next/head";
import Study from "@/components/Study";
import FieldLayout from "@/components/FieldLayout";

export function getServerSideProps({ query }) {
  return { props: { en: query.lang === "en" } };
}

export default function StudyPage({ en }) {
  return (
    <FieldLayout english={en} languageHref={en ? "/study" : "/study?lang=en"}>
      <Head><title>{en ? "Study center | IsraGem" : "מרכז הלמידה | IsraGem"}</title></Head>
      <main id="main"><Study english={en} /></main>
    </FieldLayout>
  );
}
