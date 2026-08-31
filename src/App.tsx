import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Development from "./components/Development";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import WorkExperience from "./components/WorkExperience";
import Contact from "./components/Contact";

function Footer() {
  return (
    <footer style={{ background: "#1A1A18", padding: "1.5rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
      <span className="hand" style={{ fontSize: "1.2rem", color: "#F5F0E8" }}>AY</span>
      <span style={{ fontSize: "0.6rem", letterSpacing: "0.14em", color: "rgba(245,240,232,0.35)" }}>© 2026 AAYUSHIKA BATAJU · POKHARA, NEPAL</span>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <About />
      <Development />
      <Education />
      <Projects />
      <Certificates />
      <WorkExperience />
      <Contact />
      <Footer />
    </div>
  );
}
