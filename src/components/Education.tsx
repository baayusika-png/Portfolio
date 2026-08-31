import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { Tape, SectionHeading } from "./shared";

const EDU = [
  {
    year: "2024 — Present",
    degree: "Bachelor's Degree in Informatics",
    school: "Informatics College Pokhara",
    location: "Pokhara, Nepal",
    desc: "Pursuing a comprehensive program in Informatics covering software development, databases, and modern digital technologies.",
    current: true,
  },
  {
    year: "2022 — 2024",
    degree: "School Leaving Certificate (SLC)",
    school: "Prativa Secondary School",
    location: "Palikhe Chowk, Pokhara",
    desc: "Completed secondary education with a GPA of 3.20.",
    current: false,
  },
  {
    year: "2020 — 2022",
    degree: "Secondary Education Examination (SEE)",
    school: "Vindhyaswori Adarsha Boarding School",
    location: "Mohariya Tole, Pokhara",
    desc: "Completed foundational secondary schooling with a GPA of 3.10.",
    current: false,
  },
];

/* Dot lights up when scroll line reaches its position (threshold ≈ index/count) */
function TimelineDot({ isCurrent, index, lineProgress }: { isCurrent: boolean; index: number; lineProgress: any }) {
  const threshold = (index + 0.5) / EDU.length;
  const dotScale  = useTransform(lineProgress, [threshold - 0.12, threshold], [0, 1]);
  const dotOpacity = useTransform(lineProgress, [threshold - 0.18, threshold - 0.05], [0, 1]);
  const dotGlow   = useTransform(lineProgress, [threshold, Math.min(threshold + 0.25, 1)], [0, 8]);
  const springScale = useSpring(dotScale, { stiffness: 260, damping: 18 });

  return (
    <motion.div
      style={{
        position: "absolute", left: 0, top: 22,
        width: 22, height: 22, borderRadius: "50%",
        background: "#7A1515",
        scale: springScale,
        opacity: dotOpacity,
        boxShadow: isCurrent
          ? "0 0 0 5px rgba(122,21,21,0.18), 0 0 18px rgba(122,21,21,0.5)"
          : undefined,
        zIndex: 2,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
    >
      {isCurrent && (
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 7, height: 7, borderRadius: "50%", background: "#FAF7F2" }}
        />
      )}
    </motion.div>
  );
}

function EduCard({ item, index, lineProgress }: { item: typeof EDU[0]; index: number; lineProgress: any }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  /* Each card also has its own gentle parallax */
  const { scrollYProgress: cardScroll } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cardY = useTransform(cardScroll, [0, 1], [index % 2 === 0 ? 30 : 20, index % 2 === 0 ? -20 : -15]);

  return (
    <motion.div
      ref={ref}
      style={{ y: cardY, display: "flex", gap: "2rem", alignItems: "flex-start", paddingLeft: "3.5rem", position: "relative" }}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.08 + index * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <TimelineDot isCurrent={item.current} index={index} lineProgress={lineProgress} />

      <motion.div
        className="paper-card"
        whileHover={{ y: -6, boxShadow: "5px 14px 36px rgba(0,0,0,0.18)", transition: { duration: 0.25 } }}
        style={{ flex: 1, padding: "1.6rem 1.8rem", position: "relative", transform: `rotate(${index % 2 === 0 ? -0.5 : 0.5}deg)` }}
      >
        {index === 0 && <Tape w={62} rotate={-5} top={-13} left={28} />}
        {index === 1 && <Tape w={48} rotate={4}  top={-11} right={32} />}

        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: "0.6rem" }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", fontWeight: 700, color: "#1A1A18", lineHeight: 1.25 }}>
            {item.degree}
          </h3>
          <span className="hand" style={{ fontSize: "0.85rem", color: "#7A1515", fontWeight: 700, whiteSpace: "nowrap" }}>
            {item.year}
          </span>
        </div>
        <p style={{ fontSize: "0.8rem", color: "#7A1515", fontWeight: 500, marginBottom: 2 }}>{item.school}</p>
        <p style={{ fontSize: "0.72rem", color: "#A09890", marginBottom: "0.6rem" }}>{item.location}</p>
        <p style={{ fontSize: "0.8rem", color: "#3A3834", lineHeight: 1.7, fontWeight: 300 }}>{item.desc}</p>
        {item.current && (
          <motion.span
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="hand"
            style={{ display: "inline-block", marginTop: 8, fontSize: "0.78rem", color: "#7A1515" }}
          >
            currently here ✦
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Education() {
  const sectionRef  = useRef<HTMLElement>(null);
  const timelineRef = useRef(null);

  const { scrollYProgress: sectionScroll } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const { scrollYProgress: lineProgress  } = useScroll({ target: timelineRef, offset: ["start 0.8", "end 0.3"] });

  const lineH   = useTransform(lineProgress, [0, 1], ["0%", "100%"]);
  const headingY = useTransform(sectionScroll, [0, 0.4], [24, 0]);
  const decoY1   = useTransform(sectionScroll, [0, 1], [-30, 50]);
  const decoY2   = useTransform(sectionScroll, [0, 1], [20, -40]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="graph"
      style={{ padding: "7rem 1.5rem", position: "relative", overflow: "hidden" }}
    >
      {/* torn top */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 44, overflow: "hidden" }}>
        <svg viewBox="0 0 1440 44" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
          <path d="M0,0 L0,22 C60,12 120,32 180,20 C240,8 300,28 360,18 C420,8 480,28 540,16 C600,4 660,24 720,14 C780,4 840,22 900,14 C960,6 1020,26 1080,18 C1140,10 1200,28 1260,20 C1320,12 1380,26 1440,18 L1440,0 Z" fill="#F2EBD9" />
        </svg>
      </div>

      {/* deco circles parallax */}
      <motion.div style={{ y: decoY1, position: "absolute", top: "22%", right: "3%", width: 140, height: 140, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.12)", pointerEvents: "none" }} />
      <motion.div style={{ y: decoY2, position: "absolute", bottom: "18%", left: "2%", width: 90, height: 90, borderRadius: "50%", border: "1px dashed rgba(150,120,80,0.15)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 820, margin: "0 auto" }}>

        <motion.div style={{ y: headingY, opacity: useTransform(sectionScroll, [0, 0.15], [0, 1]) }}>
          <SectionHeading n="03" title="Education" />
        </motion.div>

        <div ref={timelineRef} style={{ position: "relative", display: "flex", flexDirection: "column", gap: "2.4rem" }}>

          {/* track line */}
          <div style={{ position: "absolute", left: 10, top: 24, bottom: 24, width: 2, background: "rgba(122,21,21,0.1)", borderRadius: 1 }} />

          {/* animated fill — scroll-driven */}
          <div style={{ position: "absolute", left: 10, top: 24, bottom: 24, width: 2, overflow: "hidden", borderRadius: 1 }}>
            <motion.div style={{ width: "100%", height: lineH, background: "linear-gradient(to bottom, #7A1515 0%, rgba(122,21,21,0.35) 100%)", transformOrigin: "top" }} />
          </div>

          {EDU.map((item, i) => (
            <EduCard key={i} item={item} index={i} lineProgress={lineProgress} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          style={{ marginTop: "2.5rem", display: "flex", justifyContent: "flex-end" }}
        >
          <span className="hand" style={{ fontSize: "0.88rem", color: "#7A1515", transform: "rotate(-3deg)", display: "inline-block" }}>
            always learning more ✦
          </span>
        </motion.div>
      </div>
    </section>
  );
}
