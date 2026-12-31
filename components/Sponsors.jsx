import { sponsors, sponsorLabels } from "./sponsorData";

export default function Sponsors({ language }) {
  return (
    <div className="site-sponsors" role="group" aria-label={sponsorLabels[language]}>
      {sponsors.map(sponsor => (
        <a key={sponsor.href} href={sponsor.href} target="_blank" rel="noopener noreferrer" title={sponsor.names[language]}>
          <img src={sponsor.image} alt={sponsor.names[language]} width={100} height={38} />
        </a>
      ))}
    </div>
  );
}
