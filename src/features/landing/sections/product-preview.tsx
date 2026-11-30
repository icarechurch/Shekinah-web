import { Mark } from "../../../components/icons";

export function ProductPreview() {
  return (
    <section className="product-stage shell" aria-label="Shekinah application preview">
      <div className="stage-glow" />
      <div className="app-window">
        <div className="window-bar">
          <div className="window-title">
            <Mark /> Shekinah <span>/ live presentation</span>
          </div>
          <div className="window-controls">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="screenshot-wrap">
          <img
            src="/shekinah-interface.png"
            alt="Shekinah worship presentation interface showing a service order, slide grid, program status, and media library"
          />
        </div>
      </div>
      <div className="stage-caption">
        <span>One focused workspace</span>
        <p>Plan the service, find the slide, control the room.</p>
      </div>
    </section>
  );
}
