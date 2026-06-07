export default function Home() {
  return (
    <main
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.60), rgba(0,0,0,0.85)), url('/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "white",
        minHeight: "100vh",
        padding: "40px 60px",
        fontFamily: "Arial"
      }}
    >
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "90px",
          paddingBottom: "20px",
          borderBottom: "1px solid rgba(255,255,255,0.2)"
        }}
      >
        <strong style={{ fontSize: "1.5rem", letterSpacing: "2px" }}>
          SKI COMPOSITES
        </strong>

        <div style={{ display: "flex", gap: "25px" }}>
          <a href="#about" style={{ color: "white" }}>About</a>
          <a href="#motorsport" style={{ color: "white" }}>Motorsport</a>
          <a href="#automotive" style={{ color: "white" }}>Automotive</a>
          <a href="#contact" style={{ color: "white" }}>Contact</a>
        </div>
      </nav>

      <h1 style={{ fontSize: "5rem", marginBottom: "20px" }}>
        SKI COMPOSITES
      </h1>

      <h2 style={{ color: "#dc2626", marginBottom: "30px" }}>
        Precision. Performance. Perfection.
      </h2>

      <p style={{ fontSize: "1.3rem", maxWidth: "800px", marginBottom: "80px" }}>
        Advanced carbon fibre engineering and manufacturing for motorsport and automotive applications.
      </p>

      <section id="about" style={{ marginBottom: "60px" }}>
        <h2>About Us</h2>
        <p>
          With over 16 years of experience in the composites industry,
          SKI Composites specialises in the manufacture of premium carbon fibre components.
        </p>
      </section>

      <section id="motorsport" style={{ marginBottom: "60px" }}>
        <h2>Motorsport</h2>
        <p>
          Formula 1 race car components, aerodynamic assemblies, bodywork,
          splitters, diffusers and lightweight structural carbon fibre solutions.
        </p>
      </section>

      <section id="automotive" style={{ marginBottom: "60px" }}>
        <h2>Automotive</h2>
        <p>
          Premium visual carbon fibre components for supercars,
          performance vehicles and bespoke automotive projects.
        </p>
      </section>

      <section id="contact">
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