import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Reveal, Tape, SectionHeading } from "./shared";

export default function WorkExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  const cardY    = useTransform(scrollYProgress, [0, 1], [50, -30]);
  const cardYSp  = useSpring(cardY, { stiffness: 55, damping: 18 });
  const decoY1   = useTransform(scrollYProgress, [0, 1], [-20, 40]);
  const decoY2   = useTransform(scrollYProgress, [0, 1], [15, -35]);
  const headingY = useTransform(scrollYProgress, [0, 0.4], [20, 0]);

  return (
    <section
      id="work-experience"
      ref={sectionRef}
      className="graph"
      style={{ padding: "7rem 1.5rem", position: "relative", overflow: "hidden" }}
    >
      {/* torn top */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 44, overflow: "hidden" }}>
        <svg viewBox="0 0 1440 44" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
          <path d="M0,0 L0,18 C72,30 144,8 216,20 C288,32 360,10 432,22 C504,34 576,12 648,20 C720,28 792,8 864,18 C936,28 1008,8 1080,20 C1152,32 1224,10 1296,22 C1368,34 1416,16 1440,20 L1440,0 Z" fill="#F2EBD9" />
        </svg>
      </div>

      {/* parallax decorative rings */}
      <motion.div style={{ y: decoY1, position: "absolute", top: "20%", right: "4%", width: 120, height: 120, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.14)", pointerEvents: "none" }} />
      <motion.div style={{ y: decoY2, position: "absolute", bottom: "22%", left: "3%", width: 80, height: 80, borderRadius: "50%", border: "1px dashed rgba(150,120,80,0.16)", pointerEvents: "none" }} />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0,1], [-5, 20]), position: "absolute", top: "60%", left: "8%", width: 36, height: 36, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.1)", pointerEvents: "none" }}
      />

      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <motion.div style={{ y: headingY, opacity: useTransform(scrollYProgress, [0, 0.15], [0, 1]) }}>
          <SectionHeading n="06" title="Work Experience" />
        </motion.div>

        <Reveal>
          <div
            className="paper-card"
            style={{ padding: "0.8rem 1.4rem", display: "inline-flex", alignItems: "center", gap: 10, marginBottom: "3rem", transform: "rotate(-0.5deg)", position: "relative" }}
          >
            <Tape w={50} rotate={-4} top={-12} left={20} />
            <span className="hand" style={{ fontSize: "0.9rem", color: "#7A1515" }}>
              experience is on its way... ✦
            </span>
          </div>
        </Reveal>

        {/* empty-state card floats on scroll */}
        <motion.div style={{ y: cardYSp }}>
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -0.3 }}
            whileInView={{ opacity: 1, y: 0, rotate: -0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            whileHover={{ y: -6, rotate: 0, boxShadow: "6px 16px 44px rgba(0,0,0,0.18)", transition: { duration: 0.3 } }}
            className="paper-white"
            style={{
              padding: "4rem 2rem",
              textAlign: "center",
              position: "relative",
              border: "1px dashed rgba(122,21,21,0.3)",
            }}
          >
            <Tape w={58} rotate={-5} top={-13} left={40} />
            <Tape w={48} rotate={4}  top={-11} right={50} />

            {/* briefcase icon with subtle pulse */}
            <motion.svg
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7A1515" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"
              style={{ marginBottom: 16, opacity: 0.55 }}
            >
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
              <line x1="12" y1="12" x2="12" y2="16" />
              <line x1="10" y1="14" x2="14" y2="14" />
            </motion.svg>

            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, color: "#A09890", marginBottom: 10 }}>
              Coming Soon
            </p>
            <p style={{ fontSize: "0.82rem", color: "#A09890", fontWeight: 300, lineHeight: 1.8, maxWidth: 380, margin: "0 auto 1.5rem" }}>
              This section is ready and waiting for internships, part-time roles,
              and professional work experience as they are gained.
            </p>
            <motion.span
              animate={{ opacity: [0.45, 0.85, 0.45] }}
              transition={{ duration: 2.8, repeat: Infinity }}
              className="hand"
              style={{ fontSize: "1rem", color: "rgba(122,21,21,0.5)", display: "inline-block", transform: "rotate(-2deg)" }}
            >
              watch this space ✦
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
