import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, Tape, SectionHeading } from "./shared";

const CERT_PLACEHOLDERS = [
  { title: "React — The Complete Guide", org: "Udemy", year: "—", skill: "Frontend Development", rot: -2.5 },
  { title: "JavaScript Algorithms & Data Structures", org: "freeCodeCamp", year: "—", skill: "Programming", rot: 2 },
 
];

function CertCard({ cert, index, onOpen }: { cert: (typeof CERT_PLACEHOLDERS)[0]; index: number; onOpen: (c: typeof cert) => void }) {
  return (
    <Reveal delay={0.1 + index * 0.09} from={index % 3 === 0 ? "left" : index % 3 === 1 ? "bottom" : "right"}>
      <motion.div
        className="cert-card paper-white"
        style={{
          padding: "1.6rem",
          transform: `rotate(${cert.rot}deg)`,
          position: "relative",
          cursor: "pointer",
        }}
        onClick={() => onOpen(cert)}
        whileHover={{ y: -10, rotate: 0, boxShadow: "5px 14px 40px rgba(0,0,0,0.18)" }}
        transition={{ duration: 0.3 }}
      >
        {index % 2 === 0 && (
          <Tape w={50} rotate={index % 3 === 0 ? -5 : 4} top={-12} left={18 + (index % 4) * 10} />
        )}

        {/* certificate header bar */}
        <div
          style={{
            height: 4,
            background: "linear-gradient(90deg, #7A1515, #9B2020)",
            marginBottom: "1.2rem",
            borderRadius: 1,
          }}
        />

        <p style={{ fontSize: "0.58rem", letterSpacing: "0.2em", color: "#A09890", marginBottom: 6 }}>CERTIFICATE OF COMPLETION</p>
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.98rem",
            fontWeight: 700,
            color: "#1A1A18",
            lineHeight: 1.3,
            marginBottom: 8,
          }}
        >
          {cert.title}
        </h3>
        <p style={{ fontSize: "0.74rem", color: "#7A1515", fontWeight: 500, marginBottom: 4 }}>{cert.org}</p>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem" }}>
          <span className="stag stag-red" style={{ fontSize: "0.58rem" }}>{cert.skill}</span>
          <span className="hand" style={{ fontSize: "0.72rem", color: "#6B6560" }}>
            {cert.year === "—" ? "pending ✦" : cert.year}
          </span>
        </div>

        <p style={{ fontSize: "0.64rem", color: "#A09890", marginTop: 10, fontStyle: "italic" }}>
          click to view →
        </p>
      </motion.div>
    </Reveal>
  );
}

function Modal({ cert, onClose }: { cert: (typeof CERT_PLACEHOLDERS)[0] | null; onClose: () => void }) {
  if (!cert) return null;
  return (
    <AnimatePresence>
      {cert && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(26,26,24,0.72)",
              zIndex: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="paper-white"
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: 500,
                width: "100%",
                padding: "3rem",
                position: "relative",
              }}
            >
              <Tape w={68} rotate={-6} top={-14} left={50} />

              {/* cert border decoration */}
              <div style={{ border: "2px solid rgba(122,21,21,0.2)", padding: "2rem", textAlign: "center", position: "relative" }}>
                <div style={{ position: "absolute", top: 6, left: 6, right: 6, bottom: 6, border: "1px solid rgba(122,21,21,0.1)" }} />

                <p style={{ fontSize: "0.6rem", letterSpacing: "0.25em", color: "#A09890", marginBottom: "1.2rem" }}>
                  CERTIFICATE OF COMPLETION
                </p>
                <div
                  style={{ width: 48, height: 2, background: "linear-gradient(90deg, #7A1515, #9B2020)", margin: "0 auto 1.2rem" }}
                />
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", color: "#6B6560", marginBottom: "0.5rem" }}>
                  This certifies that
                </p>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#1A1A18", marginBottom: "0.5rem" }}>
                  Aayushika Bataju
                </h2>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", color: "#6B6560", marginBottom: "1rem" }}>
                  has completed
                </p>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: "#7A1515", lineHeight: 1.3, marginBottom: "1rem" }}>
                  {cert.title}
                </h3>
                <p style={{ fontSize: "0.8rem", color: "#6B6560", marginBottom: "1.5rem" }}>
                  Issued by <strong>{cert.org}</strong>
                </p>
                <span className="stag stag-red">{cert.skill}</span>
              </div>

              <p className="hand" style={{ textAlign: "center", marginTop: "1.2rem", fontSize: "0.85rem", color: "#A09890" }}>
                certificate pending ✦
              </p>

              <button
                onClick={onClose}
                style={{
                  position: "absolute",
                  top: 16,
                  right: 20,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1.2rem",
                  color: "#6B6560",
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function Certificates() {
  const [selected, setSelected] = useState<(typeof CERT_PLACEHOLDERS)[0] | null>(null);

  return (
    <>
      <section
        id="certificates"
        className="graph"
        style={{ padding: "7rem 1.5rem", position: "relative", overflow: "hidden" }}
      >
        {/* torn top */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 44, overflow: "hidden" }}>
          <svg viewBox="0 0 1440 44" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
            <path d="M0,0 L0,18 C72,30 144,8 216,20 C288,32 360,10 432,22 C504,34 576,12 648,24 C720,36 792,12 864,22 C936,32 1008,10 1080,20 C1152,30 1224,8 1296,20 C1368,32 1416,16 1440,20 L1440,0 Z" fill="#F2EBD9" />
          </svg>
        </div>

        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionHeading n="05" title="Certificates" />

          <Reveal>
            <div
              className="paper-card"
              style={{ padding: "0.8rem 1.2rem", display: "inline-flex", alignItems: "center", gap: 8, marginBottom: "2.5rem", transform: "rotate(-0.5deg)" }}
            >
              <Tape w={44} rotate={-4} top={-10} left={16} />
              <span className="hand" style={{ fontSize: "0.88rem", color: "#7A1515" }}>
                certificates I'm working towards ✦
              </span>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2rem", alignItems: "start" }}>
            {CERT_PLACEHOLDERS.map((c, i) => (
              <CertCard key={c.title} cert={c} index={i} onOpen={setSelected} />
            ))}
          </div>
        </div>
      </section>

      <Modal cert={selected} onClose={() => setSelected(null)} />
    </>
  );
}
