export const sponsors = [
  {
    href: "https://www.tau.ac.il/",
    image: "/TAU_Logo.svg",
    names: { he: "אוניברסיטת תל אביב", en: "Tel Aviv University", ar: "جامعة تل أبيب" },
  },
  {
    href: "https://www.ort.org.il/",
    image: "/ORT_Logo.png",
    names: { he: "אורט", en: "ORT", ar: "أورط" },
  },
  {
    href: "https://igem.org/",
    image: "/iGem_dark_Logo.svg",
    names: { he: "iGEM", en: "iGEM", ar: "iGEM" },
  },
];

export const sponsorLabels = { he: "שותפים", en: "Partners", ar: "الشركاء" };

export function renderSponsors(language) {
  const links = sponsors.map(sponsor =>
    `<a href="${sponsor.href}" target="_blank" rel="noopener noreferrer" title="${sponsor.names[language]}"><img src="${sponsor.image}" alt="${sponsor.names[language]}" width="100" height="38"></a>`
  ).join("");
  return `<div class="site-sponsors" role="group" aria-label="${sponsorLabels[language]}">${links}</div>`;
}
