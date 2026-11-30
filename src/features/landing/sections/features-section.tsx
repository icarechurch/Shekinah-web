import { ArrowIcon } from "../../../components/icons";
import { features } from "../content";

export function FeaturesSection() {
  return (
    <section className="features shell" id="features">
      <div className="section-heading">
        <p className="section-kicker">Everything essential</p>
        <h2>
          Built around the service,
          <br />
          not around the software.
        </h2>
        <p>
          Shekinah keeps complexity behind the scenes so volunteers can focus on worship, the Word,
          and the people in the room.
        </p>
      </div>
      <div className="feature-list">
        {features.map((feature) => (
          <article className="feature-row" key={feature.number}>
            <span className="feature-number">{feature.number}</span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
            <span className="feature-arrow">
              <ArrowIcon />
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
