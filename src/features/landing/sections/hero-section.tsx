import { DownloadIcon, GithubIcon } from "../../../components/icons";
import { downloadUrl, githubUrl } from "../content";

export function HeroSection() {
  return (
    <section className="hero shell">
      <div className="eyebrow">
        <span /> For the Church · For the message · For His glory
      </div>
      <h1>
        Worship first.
        <br />
        <em>Technology second.</em>
      </h1>
      <p className="hero-copy">
        Shekinah keeps lyrics, Scripture, and every service cue clear and ready—even on an Intel
        Celeron computer with just 4 GB of RAM.
      </p>
      <div className="hero-actions">
        <a className="button button-primary" href={downloadUrl} target="_blank" rel="noreferrer">
          <DownloadIcon /> Download free
        </a>
        <a className="button button-ghost" href={githubUrl} target="_blank" rel="noreferrer">
          <GithubIcon /> View on GitHub
        </a>
      </div>
      <div className="hardware-proof">
        <span className="hardware-status" />
        <strong>Intel Celeron + 4 GB RAM</strong>
        <span>Runs smoothly on modest hardware</span>
      </div>
      <p className="platform-note">Created to serve, not to spend, and not to panic.</p>
    </section>
  );
}
