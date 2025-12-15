import Topbar from "../../components/topbar/Topbar";

export default function Imprint() {
  return (
    <>
      <header>
        <Topbar />
      </header>

      <main id="main" className="container">
        <h1>Imprint</h1>
        <p>
          <strong>Company:</strong> PetMeet UG (haftungsbeschränkt)
        </p>
        <br></br>
        <p>
          <strong>Representative:</strong> Jane Doe
        </p>
        <br></br>
        <p>
          <strong>Address:</strong> Example Street 1, 12345 Berlin, Germany
        </p>
        <br></br>
        <p>
          <strong>Email:</strong> hello@petmeet.example
        </p>
        <br></br>
        {/* Optional if applicable */}
        <p>
          <strong>Register:</strong> HRB 123456, AG Berlin-Charlottenburg
        </p>
        <br></br>
        <p>
          <strong>VAT ID:</strong> DE123456789
        </p>
      </main>
    </>
  );
}
