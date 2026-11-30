import { DownloadIcon } from "../../../components/icons";
import { downloadUrl } from "../content";

export function FinalCtaSection() {
  return (
    <section className="final-cta shell">
      <div>
        <p className="section-kicker">Ready when you are</p>
        <h2>
          Your next service
          <br />
          deserves a lighter tool.
        </h2>
      </div>
      <div className="final-action">
        <p>Free forever. Open source. Created to serve the Church by I Care Center.</p>
        <a className="button button-primary" href={downloadUrl} target="_blank" rel="noreferrer">
          <DownloadIcon /> Download Shekinah
        </a>
      </div>
    </section>
  );
}
