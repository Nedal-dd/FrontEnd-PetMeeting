import Topbar from "../../components/topbar/Topbar";

export default function Privacy() {
  return (
    <>
      <header>
        <Topbar />
      </header>

      <main id="main" className="container">
        <h1>Privacy Policy</h1>
        <p>
          <strong>Controller:</strong> PetMeet UG, Example Street 1, 12345
          Berlin, Germany, privacy@petmeet.example
        </p>

        <h2>What we process & why</h2>
        <ul>
          <li>Accounts & login (GDPR Art. 6(1)(b))</li>
          <li>Security/logs (Art. 6(1)(f))</li>
          <li>Contact requests (Art. 6(1)(b)/(f))</li>
          <li>Analytics (only with consent, Art. 6(1)(a))</li>
        </ul>

        <h2>Your rights</h2>
        <p>
          You can request access, rectification, deletion, restriction,
          portability, and object to processing. You can withdraw consent at any
          time and lodge a complaint with your supervisory authority.
        </p>

        <h2>Basics</h2>
        <p>
          Data may be processed by our EU/EAA processors; if outside the EEA,
          safeguards (SCCs) apply.
        </p>
        <p>
          Retention: as required for the purpose or legal obligations; logs ≤ 90
          days.
        </p>
        <p>
          Cookies: essential for login; analytics only with consent (change in
          cookie settings).
        </p>

        <p>
          <em>Last updated: 12 Oct 2025</em>
        </p>
      </main>
    </>
  );
}
