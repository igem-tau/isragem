export { default } from "@/pages/field-notes";

export function getServerSideProps({ query }) {
  return { props: { hebrew: query.lang !== "en" } };
}
