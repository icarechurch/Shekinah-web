import { useState } from "react";
import { GithubIcon, Mark } from "./icons";
import { downloadUrl, githubUrl } from "../features/landing/content";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="nav shell" aria-label="Main navigation">
      <a className="brand" href="/" aria-label="Shekinah home" onClick={closeMenu}>
        <Mark className="brand-mark" />
        <span>Shekinah</span>
        <span className="brand-by">by I Care Center</span>
      </a>
      <button
        className="menu-button"
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label="Toggle navigation"
        aria-controls="site-navigation"
        aria-expanded={menuOpen}
      >
        <span />
        <span />
      </button>
      <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`} id="site-navigation">
        <a href="/#features" onClick={closeMenu}>
          Features
        </a>
        <a href="/#performance" onClick={closeMenu}>
          Performance
        </a>
        <a href="/contributing" onClick={closeMenu}>
          Contribute
        </a>
        <a href={githubUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
          Docs
        </a>
        <a
          className="nav-github"
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Shekinah on GitHub"
          onClick={closeMenu}
        >
          <GithubIcon />
        </a>
        <a
          className="nav-download"
          href={downloadUrl}
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Get Shekinah
        </a>
      </div>
    </nav>
  );
}
