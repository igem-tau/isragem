import { resolveLanguage } from "@/components/siteLanguage";

export { default } from "@/pages/field-notes";

export function getServerSideProps({ query }) {
  return { props: { language: resolveLanguage(query.lang, "he") } };
}
