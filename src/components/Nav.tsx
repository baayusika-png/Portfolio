import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SECTIONS = ["home", "about", "development", "education", "projects", "certificates", "work-experience", "contact"];
const LABELS: Record<string, string> = {
  home: "HOME",
  about: "ABOUT",
  development: "DEVELOPMENT",
  education: "EDUCATION",
  projects: "PROJECTS",
  certificates: "CERTIFICATES",
  "work-experience": "EXPERIENCE",
  contact: "CONTACT",
};

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);

    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: scrolled ? "10px 28px" : "18px 28px",
      background: scrolled ? "rgba(245,240,232,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(150,120,80,0.16)" : "none",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <a href="#home" className="hand" style={{ fontSize: "1.7rem", fontWeight: 700, color: "#1A1A18" }}>AY</a>

        <div className="hidden lg:flex items-center gap-5">
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`}
              className={`nav-link${active === id ? " active" : ""}`}
              style={{ fontSize: "0.59rem", fontWeight: 500, letterSpacing: "0.16em", color: active === id ? "#7A1515" : "#3A3834", textDecoration: "none", transition: "color 0.2s", paddingBottom: 2, whiteSpace: "nowrap" }}>
              {LABELS[id]}
            </a>
          ))}
        </div>

        <button className="lg:hidden flex flex-col gap-1.5 p-1 cursor-pointer" style={{ background: "none", border: "none" }} onClick={() => setOpen(!open)} aria-label="Menu">
          {[0, 1, 2].map((i) => (
            <span key={i} style={{ display: "block", width: 22, height: 1.5, background: "#1A1A18", transition: "all 0.3s", opacity: i === 1 && open ? 0 : 1, transform: i === 0 && open ? "rotate(45deg) translate(3px,4px)" : i === 2 && open ? "rotate(-45deg) translate(3px,-4px)" : "none" }} />
          ))}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }}
            className="lg:hidden paper-card"
            style={{ margin: "10px 8px 0", padding: "1.5rem 2rem", borderRadius: 4, display: "flex", flexDirection: "column", gap: "1rem" }}>
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
                style={{ fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.16em", color: active === id ? "#7A1515" : "#1A1A18", textDecoration: "none" }}>
                {LABELS[id]}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
