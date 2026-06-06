export default function Home() {
  return (
    <main style={{
      backgroundColor: "#050505",
      color: "white",
      minHeight: "100vh",
      padding: "60px",
      fontFamily: "Arial"
    }}>
      <h1 style={{
        fontSize: "4rem",
        marginBottom: "20px"
      }}>
        SKI COMPOSITES
      </h1>

      <h2 style={{
        color: "#dc2626",
        marginBottom: "30px"
      }}>
        Precision. Performance. Perfection.
      </h2>

      <p style={{
        fontSize: "1.2rem",
        maxWidth: "800px",
        marginBottom: "50px"
      }}>
        Advanced carbon fibre engineering and manufacturing for
        motorsport and automotive applications.
      </p>

      <section style={{ marginBottom: "50px" }}>
        <h2>About Us</h2>
        <p>
          With over 16 years of experience in the composites industry,
          SKI Composites specialises in the manufacture of premium
          carbon fibre components for motorsport and automotive
          applications.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2>Motorsport</h2>
        <p>
          Formula 1 race car components, aerodynamic assemblies,
          bodywork, splitters, diffusers and lightweight structural
          carbon fibre solutions.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2>Automotive</h2>
        <p>
          Premium visual carbon fibre components for supercars,
          performance vehicles and bespoke automotive projects.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>07921 921534</p>
        <p>
          Springfield Lorry Park<br />
          Bognor Road<br />
          Merston<br />
          Chichester<br />
          West Sussex<br />
          PO20 1EJ
        </p>
      </section>
    </main>
  );
}