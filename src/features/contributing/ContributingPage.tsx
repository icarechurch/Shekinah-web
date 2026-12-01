import { GithubIcon, Mark } from "../../components/icons";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { githubUrl } from "../landing/content";

const repositoryReadmeUrl = `${githubUrl}#readme`;
const issuesUrl = `${githubUrl}/issues`;
const pullRequestsUrl = `${githubUrl}/pulls`;

const pageSections = [
  ["start-here", "Start here"],
  ["stack", "Project stack"],
  ["setup", "Set up locally"],
  ["ways-to-help", "Ways to help"],
  ["workflow", "The workflow"],
  ["standards", "What we value"],
  ["pull-requests", "Pull requests"],
] as const;

export function ContributingPage() {
  return (
    <main className="contributing-page">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <SiteHeader />

      <section className="contributing-hero shell">
        <a className="back-link" href="/">
          Back to Shekinah
        </a>
        <div className="contributing-hero-grid">
          <div>
            <p className="section-kicker">Contributing to Shekinah</p>
            <h1>
              Build something
              <br />
              <em>worth serving.</em>
            </h1>
            <p className="contributing-lede">
              Shekinah is open source because the Church is bigger than one team. Whether you are
              fixing a small rough edge, testing a service on real hardware, or shaping a larger
              feature, your contribution helps make worship technology calmer and more dependable.
            </p>
            <div className="contributing-hero-actions">
              <a
                className="button button-primary"
                href={issuesUrl}
                target="_blank"
                rel="noreferrer"
              >
                Find an issue
              </a>
              <a
                className="button button-ghost"
                href={repositoryReadmeUrl}
                target="_blank"
                rel="noreferrer"
              >
                Read the repository
              </a>
            </div>
          </div>

          <aside className="contributing-signal" aria-label="Contribution principles">
            <div className="contributing-signal-mark">
              <Mark />
            </div>
            <p className="contributing-signal-kicker">A simple standard</p>
            <p className="contributing-signal-quote">
              Make the next service easier for the person who has to lead it.
            </p>
            <div className="contributing-signal-meta">
              <span>Shekinah</span>
              <span>Open source · Church focused</span>
            </div>
          </aside>
        </div>
      </section>

      <div className="contributing-layout shell">
        <aside className="contributing-toc" aria-label="On this page">
          <p className="section-kicker">On this page</p>
          <nav>
            {pageSections.map(([id, label]) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
          <div className="contributing-toc-note">
            <span className="hardware-status" />
            <p>
              Questions are welcome. Open an issue even if you are still figuring out the right
              question.
            </p>
          </div>
        </aside>

        <div className="contributing-content">
          <section className="contributing-section" id="start-here">
            <p className="section-kicker">Start here</p>
            <h2>A good contribution starts with context.</h2>
            <p className="contributing-section-intro">
              Before writing code, get a feel for the problem Shekinah is trying to solve. Read the
              project README, look through open issues, and spend a little time understanding the
              service workflow behind the feature. The best changes are technically sound and
              genuinely useful in a church setting. If this page and the repository differ, the
              checked-in README and CMake presets are the source of truth.
            </p>

            <div className="contributing-callout">
              <div>
                <span className="callout-label">The short version</span>
                <strong>
                  Choose a real problem. Make a focused change. Leave the project clearer.
                </strong>
              </div>
              <a href={repositoryReadmeUrl} target="_blank" rel="noreferrer">
                Read the README
              </a>
            </div>

            <div className="contributing-setup-grid">
              <article>
                <span className="contributing-card-icon">01</span>
                <h3>Know the project</h3>
                <p>
                  Start with the main repository README and the existing issue conversations. They
                  contain the current setup instructions, supported platforms, and project context.
                </p>
              </article>
              <article>
                <span className="contributing-card-icon">02</span>
                <h3>Set up locally</h3>
                <p>
                  Use the Windows UCRT64 setup and checked-in CMake presets described below. Keep
                  your local setup reproducible so another contributor can follow your steps.
                </p>
              </article>
              <article>
                <span className="contributing-card-icon">03</span>
                <h3>Start small</h3>
                <p>
                  A clear bug report, a tested fix, or a documentation improvement is a meaningful
                  way to begin. You do not need to understand every part of Shekinah first.
                </p>
              </article>
            </div>
          </section>

          <section className="contributing-section" id="stack">
            <p className="section-kicker">Project stack</p>
            <h2>Native, focused, and built for the room.</h2>
            <p className="contributing-section-intro">
              Shekinah is an under-construction ProPresenter alternative for I Care Balaybay
              Mountain Church and I Care SBMA. It is a Windows-first native desktop application
              designed to stay useful on modest church computers, including Celeron-class machines
              with 4 GB of RAM.
            </p>
            <div className="contributing-stack-grid">
              <article>
                <span className="stack-label">Language</span>
                <strong>C++20</strong>
                <p>Strict standard C++ with compiler warnings enabled as errors.</p>
              </article>
              <article>
                <span className="stack-label">Build</span>
                <strong>CMake + Ninja</strong>
                <p>CMake 3.28 or newer with checked-in debug and release presets.</p>
              </article>
              <article>
                <span className="stack-label">UI and media</span>
                <strong>Qt 6.7</strong>
                <p>
                  Qt Widgets, Multimedia, MultimediaWidgets, and Qt Test power the desktop
                  experience.
                </p>
              </article>
              <article>
                <span className="stack-label">Persistence</span>
                <strong>SQLite 3</strong>
                <p>Project content and metadata live in SQLite while media stays file-backed.</p>
              </article>
              <article>
                <span className="stack-label">Testing</span>
                <strong>CTest + Catch2 3</strong>
                <p>
                  Catch2, Qt Test, integration, end-to-end, and performance coverage run through
                  CTest.
                </p>
              </article>
              <article>
                <span className="stack-label">Platform</span>
                <strong>Windows UCRT64</strong>
                <p>
                  MSYS2, GCC/G++, GitHub Actions, nlohmann-json, OpenSSL Crypto, and NSIS tooling.
                </p>
              </article>
            </div>
            <div className="contributing-architecture">
              <div>
                <span>Architecture boundaries</span>
                <p>
                  Keep responsibilities separated between the Qt-independent domain model,
                  application services, media and rendering, SQLite storage, and the Qt UI.
                </p>
              </div>
              <div className="architecture-paths">
                <code>src/core/domain</code>
                <code>src/core/application</code>
                <code>src/media</code>
                <code>src/storage/sqlite</code>
                <code>src/ui</code>
              </div>
            </div>
          </section>

          <section className="contributing-section" id="setup">
            <p className="section-kicker">Set up locally</p>
            <h2>From a clean machine to a debug build.</h2>
            <p className="contributing-section-intro">
              The supported development environment is Windows with MSYS2’s UCRT64 toolchain. The
              CMake presets expect GCC at <code>C:/msys64/ucrt64/bin/g++.exe</code> and use
              <code>C:/msys64/ucrt64</code> as the package prefix.
            </p>
            <div className="contributing-setup-note">
              <span className="hardware-status" />
              <p>
                Shekinah currently has no application-specific environment variables. Configuration
                comes from the CMake presets and the local MSYS2 installation.
              </p>
            </div>
            <div className="contributing-code-list">
              <article className="contributing-code-card">
                <div className="contributing-code-heading">
                  <span>01</span>
                  <div>
                    <strong>Install the toolchain and dependencies</strong>
                    <p>Run these commands from PowerShell after installing MSYS2.</p>
                  </div>
                </div>
                <pre>
                  <code>
                    {String.raw`& C:\msys64\usr\bin\bash.exe -lc 'pacman -Syu --noconfirm'
& C:\msys64\usr\bin\bash.exe -lc 'pacman -S --needed --noconfirm mingw-w64-ucrt-x86_64-cmake mingw-w64-ucrt-x86_64-ninja mingw-w64-ucrt-x86_64-gcc mingw-w64-ucrt-x86_64-qt6-base mingw-w64-ucrt-x86_64-qt6-multimedia mingw-w64-ucrt-x86_64-qt6-multimedia-widgets mingw-w64-ucrt-x86_64-sqlite3 mingw-w64-ucrt-x86_64-catch mingw-w64-ucrt-x86_64-nlohmann-json mingw-w64-ucrt-x86_64-openssl'`}
                  </code>
                </pre>
              </article>
              <article className="contributing-code-card">
                <div className="contributing-code-heading">
                  <span>02</span>
                  <div>
                    <strong>Clone, configure, and build</strong>
                    <p>The debug preset is the normal starting point for development.</p>
                  </div>
                </div>
                <pre>
                  <code>
                    {String.raw`git clone https://github.com/icarechurch/Shekinah.git
cd Shekinah
cmake --preset windows-ucrt64-debug
cmake --build --preset windows-ucrt64-debug`}
                  </code>
                </pre>
                <p className="contributing-code-result">
                  The debug executable is written to
                  <code>build/windows-ucrt64-debug/shekinah_app.exe</code>.
                </p>
              </article>
              <article className="contributing-code-card">
                <div className="contributing-code-heading">
                  <span>03</span>
                  <div>
                    <strong>Run the app and the test gate</strong>
                    <p>Run the full, unfiltered CTest command before requesting review.</p>
                  </div>
                </div>
                <pre>
                  <code>
                    {String.raw`.\build\windows-ucrt64-debug\shekinah_app.exe
ctest --test-dir build/windows-ucrt64-debug --output-on-failure`}
                  </code>
                </pre>
              </article>
            </div>
            <div className="contributing-secondary-setup">
              <article>
                <span className="stack-label">Release validation</span>
                <p>
                  Use the release preset for performance-sensitive changes and release confidence.
                </p>
                <code>{String.raw`cmake --preset windows-ucrt64-release
cmake --build --preset windows-ucrt64-release
ctest --test-dir build/windows-ucrt64-release --output-on-failure`}</code>
              </article>
              <article>
                <span className="stack-label">First-release installer</span>
                <p>
                  Install NSIS when you need to package a self-contained per-user Windows installer.
                </p>
                <code>{String.raw`.\tools\installer\build-installer.ps1`}</code>
              </article>
            </div>
            <div className="contributing-benchmark-note">
              <div>
                <span className="stack-label">Low-end verification</span>
                <strong>
                  Test the target hardware when your change touches media or resources.
                </strong>
              </div>
              <p>
                The minimum target is an Intel Celeron N4000-class machine with UHD 600 graphics and
                4 GB of RAM. Run the benchmark for media loading, rendering, or resource-governor
                changes, and follow the full transition benchmark procedure for real hardware
                acceptance.
              </p>
            </div>
          </section>

          <section className="contributing-section" id="ways-to-help">
            <p className="section-kicker">Ways to help</p>
            <h2>There is more than one way to contribute.</h2>
            <div className="contributing-help-list">
              <article>
                <span className="help-marker">01</span>
                <div>
                  <h3>Report a bug</h3>
                  <p>
                    Tell us what happened, what you expected, and how to reproduce it. Include the
                    operating system, Shekinah version, and any relevant service or hardware
                    details.
                  </p>
                </div>
              </article>
              <article>
                <span className="help-marker">02</span>
                <div>
                  <h3>Improve the experience</h3>
                  <p>
                    Suggest a clearer flow, a more accessible control, or a better way to prepare
                    and present a service. Explain the ministry context behind the idea.
                  </p>
                </div>
              </article>
              <article>
                <span className="help-marker">03</span>
                <div>
                  <h3>Test in the real world</h3>
                  <p>
                    Try changes in the environments that matter: a Sunday service, a modest
                    computer, a second display, or a less-than-perfect network. Practical feedback
                    is product insight.
                  </p>
                </div>
              </article>
              <article>
                <span className="help-marker">04</span>
                <div>
                  <h3>Strengthen the docs</h3>
                  <p>
                    Clarify setup steps, document a workflow, improve an example, or help another
                    contributor avoid a trap you already found.
                  </p>
                </div>
              </article>
            </div>
          </section>

          <section className="contributing-section" id="workflow">
            <p className="section-kicker">The workflow</p>
            <h2>Small loops make better software.</h2>
            <div className="contributing-workflow">
              <div className="contributing-workflow-step">
                <span>01</span>
                <div>
                  <h3>Find or open an issue</h3>
                  <p>
                    Check for existing work first. For a new idea, describe the problem before
                    proposing the implementation.
                  </p>
                </div>
              </div>
              <div className="contributing-workflow-step">
                <span>02</span>
                <div>
                  <h3>Branch from the current default branch</h3>
                  <p>
                    Use a short, descriptive branch name and keep unrelated work out of the branch.
                  </p>
                </div>
              </div>
              <div className="contributing-workflow-step">
                <span>03</span>
                <div>
                  <h3>Make one coherent change</h3>
                  <p>
                    Prefer a focused pull request that is easy to review, test, and revert if
                    needed.
                  </p>
                </div>
              </div>
              <div className="contributing-workflow-step">
                <span>04</span>
                <div>
                  <h3>Run the project checks</h3>
                  <p>
                    Use the repository’s documented build, test, format, and lint commands before
                    opening the pull request.
                  </p>
                </div>
              </div>
              <div className="contributing-workflow-step">
                <span>05</span>
                <div>
                  <h3>Open the pull request</h3>
                  <p>
                    Explain the problem, the approach, the verification you ran, and anything
                    reviewers should try manually.
                  </p>
                </div>
              </div>
              <div className="contributing-workflow-step">
                <span>06</span>
                <div>
                  <h3>Stay with the change</h3>
                  <p>
                    Respond to review comments, keep the branch current, and help confirm the change
                    once it lands.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="contributing-section" id="standards">
            <p className="section-kicker">What we value</p>
            <h2>Built with care for the people using it.</h2>
            <div className="contributing-values-grid">
              <article>
                <h3>In the code</h3>
                <ul>
                  <li>Keep changes understandable and close to the project’s existing patterns.</li>
                  <li>Prefer accessible, keyboard-friendly interfaces and clear feedback.</li>
                  <li>Test behavior that could affect a live service or a user’s library.</li>
                  <li>
                    Avoid unrelated refactors and drive-by formatting in focused pull requests.
                  </li>
                </ul>
              </article>
              <article>
                <h3>In the product</h3>
                <ul>
                  <li>Put worship and the person serving in the room before novelty.</li>
                  <li>Respect modest hardware, real constraints, and the need for reliability.</li>
                  <li>Make important actions visible, calm, and recoverable under pressure.</li>
                  <li>
                    Design for churches with different sizes, resources, and technical confidence.
                  </li>
                </ul>
              </article>
            </div>
          </section>

          <section className="contributing-section" id="pull-requests">
            <p className="section-kicker">Pull requests</p>
            <h2>Help reviewers understand the change.</h2>
            <p className="contributing-section-intro">
              A pull request is a conversation, not a hand-off. Give reviewers enough context to
              evaluate the change without reconstructing the whole problem from the diff.
            </p>
            <div className="contributing-pr-card">
              <div className="contributing-pr-heading">
                <GithubIcon />
                <div>
                  <span className="callout-label">Before you request review</span>
                  <strong>A clear checklist keeps the conversation moving.</strong>
                </div>
              </div>
              <ul className="contributing-checklist">
                <li>Explain the user or ministry problem this change addresses.</li>
                <li>Link the related issue or explain why one was not needed.</li>
                <li>Describe the implementation in plain language.</li>
                <li>List the checks you ran and any manual testing still needed.</li>
                <li>Add screenshots or a short recording for visible UI changes.</li>
                <li>Call out follow-up work instead of quietly expanding the scope.</li>
              </ul>
            </div>
          </section>

          <section className="contributing-final" aria-labelledby="contributing-final-title">
            <p className="section-kicker">Ready when you are</p>
            <h2 id="contributing-final-title">Bring your questions, your craft, and your care.</h2>
            <p>
              Open an issue, join an existing conversation, or send a pull request when you have a
              change ready. Every thoughtful contribution helps Shekinah serve the Church better.
            </p>
            <div className="contributing-final-actions">
              <a className="button button-light" href={issuesUrl} target="_blank" rel="noreferrer">
                Browse issues
              </a>
              <a className="text-link" href={pullRequestsUrl} target="_blank" rel="noreferrer">
                View pull requests
              </a>
            </div>
          </section>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}
