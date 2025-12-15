import Topbar from "../../components/topbar/Topbar";

export default function AccessibilityStatement() {
  return (
    <>
      <header>
        <Topbar />
      </header>

      <main id="main" className="container" aria-labelledby="a11y-title">
        <h1 id="a11y-title">Accessibility Statement</h1>

        <section aria-labelledby="a11y-scope">
          <h2 id="a11y-scope">Scope</h2>
          <p>
            This statement applies to the “PetMeet” website and describes the
            current state of accessibility.
          </p>
        </section>

        <section aria-labelledby="a11y-standard">
          <h2 id="a11y-standard">Compliance Status</h2>
          <p>
            The website aims to meet the requirements of the{" "}
            <strong>WCAG 2.2, Level AA</strong> (aligned with German BITV).
            Latest evaluation: <time dateTime="2025-10-12">12 Oct 2025</time>.
          </p>
        </section>

        <section aria-labelledby="a11y-measures">
          <h2 id="a11y-measures">Measures Implemented</h2>
          <ul>
            <li>
              Keyboard operability: interactive elements are usable with
              Tab/Shift+Tab/Enter/Space.
            </li>
            <li>Visible focus indicators on interactive elements.</li>
            <li>
              Alternative text for meaningful images; decorative images are
              ignored by assistive tech.
            </li>
            <li>
              Accessible forms with labels, help text, and clear error messages.
            </li>
            <li>
              Text and UI contrast meet WCAG thresholds (at least 4.5:1 for body
              text); information is not conveyed by color alone.
            </li>
            <li>
              Responsive layout usable at 200% zoom without loss of content or
              functionality.
            </li>
            <li>
              Live regions for status/notifications to support screen readers.
            </li>
            <li>
              Respects <code>prefers-reduced-motion</code> to reduce animations.
            </li>
          </ul>
        </section>

        <section aria-labelledby="a11y-known">
          <h2 id="a11y-known">Known Limitations</h2>
          <p>The following issues are known and being addressed:</p>
          <ul>
            <li>Some buttons still use generic labels/tooltips.</li>
            <li>
              Tab components are being migrated to ARIA tab roles and
              relationships.
            </li>
          </ul>
          <p>
            Planned resolution by <time dateTime="2025-11-30">30 Nov 2025</time>
            .
          </p>
        </section>

        <section aria-labelledby="a11y-feedback">
          <h2 id="a11y-feedback">Feedback and Contact</h2>
          <p>
            Found an accessibility barrier? Please contact us at
            <a href="mailto:accessibility@petmeet.example">
              {" "}
              accessibility@petmeet.example
            </a>
            .
          </p>
          <p>
            Include the page, step to reproduce, and your browser/device. We
            usually respond within 5 business days.
          </p>
        </section>

        <section aria-labelledby="a11y-enforcement">
          <h2 id="a11y-enforcement">Enforcement Procedure (Note)</h2>
          <p>
            Public sector bodies in Germany have an official conciliation
            procedure. We are a private provider; this note is for transparency.
            On request, we can provide the relevant authority for your federal
            state.
          </p>
        </section>

        <section aria-labelledby="a11y-shortcuts">
          <h2 id="a11y-shortcuts">Keyboard/Screen Reader Tips</h2>
          <ul>
            <li>
              <kbd>Tab</kbd>/<kbd>Shift</kbd>+<kbd>Tab</kbd>: move focus
            </li>
          </ul>
        </section>

        <footer aria-label="Meta">
          <p>
            Created on <time dateTime="2025-10-12">12 Oct 2025</time>. See above
            for last update.
          </p>
        </footer>
      </main>
    </>
  );
}
