import { ArrowIcon, GithubIcon } from "../../../components/icons";
import { githubUrl } from "../content";

export function OpenSourceSection() {
  return (
    <section className="open-source shell">
      <div className="open-source-mark">
        <GithubIcon />
      </div>
      <p className="section-kicker">Open by design</p>
      <h2>
        Software the church
        <br />
        can build together.
      </h2>
      <p>
        Inspect the code, report an issue, suggest an improvement, or help shape what comes next.
        Shekinah belongs in the open so the Church can build and steward it together.
      </p>
      <a className="button button-light" href={githubUrl} target="_blank" rel="noreferrer">
        Visit the repository <ArrowIcon />
      </a>
    </section>
  );
}
