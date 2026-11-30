import { ArrowIcon } from "../../../components/icons";
import { githubUrl, workflowSteps } from "../content";

export function WorkflowSection() {
  return (
    <section className="workflow shell">
      <div className="workflow-card">
        <div className="workflow-copy">
          <p className="section-kicker">From plan to projection</p>
          <h2>A calm booth starts with a clear workflow.</h2>
          <p>
            Prepare every cue with care, then move through the service with the next slide always in
            sight—calm, clear, and ready to serve.
          </p>
          <a href={githubUrl} target="_blank" rel="noreferrer">
            Explore the project <ArrowIcon />
          </a>
        </div>
        <div className="workflow-visual" aria-hidden="true">
          <div className="workflow-top">
            <span>Sunday service</span>
            <span>READY</span>
          </div>
          {workflowSteps.map((step, index) => (
            <div className={`workflow-step ${index === 1 ? "active" : ""}`} key={step}>
              <b>{String(index + 1).padStart(2, "0")}</b>
              <span>{step}</span>
              <i />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
