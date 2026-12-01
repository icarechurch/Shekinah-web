import { GithubIcon, Mark } from "./icons";
import { githubUrl } from "../features/landing/content";

export function SiteFooter() {
  return (
    <footer className="footer shell">
      <a className="brand" href="/">
        <Mark className="brand-mark" />
        <span>Shekinah</span>
      </a>
      <p>Made for worship. Offered for the Church.</p>
      <div>
        <a href="/#features">Features</a>
        <a href="/contributing">Contribute</a>
        <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="Shekinah on GitHub">
          <GithubIcon />
          <span className="sr-only">GitHub</span>
        </a>
        <a href="https://icarecenter.netlify.app" target="_blank" rel="noreferrer">
          I Care Center
        </a>
      </div>
    </footer>
  );
}
