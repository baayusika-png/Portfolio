import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { Tape } from "./shared";

const TORN = "polygon(0% 4%,3% 0%,6% 3%,9% 0%,13% 2%,17% 0%,21% 3%,25% 0%,29% 2%,33% 0%,37% 3%,41% 0%,45% 2%,50% 0%,55% 2%,59% 0%,63% 3%,67% 0%,71% 2%,75% 0%,79% 3%,83% 0%,87% 2%,91% 0%,95% 3%,98% 0%,100% 2%,100% 96%,97% 100%,93% 97%,89% 100%,85% 97%,81% 100%,77% 97%,73% 100%,69% 97%,65% 100%,61% 97%,57% 100%,53% 97%,49% 100%,45% 97%,41% 100%,37% 97%,33% 100%,29% 97%,25% 100%,21% 97%,17% 100%,13% 97%,9% 100%,5% 97%,2% 100%,0% 97%)";

const NODES = [
  { id: "frontend",  label: "Frontend",       techs: ["HTML", "CSS", "JavaScript", "React"],          tapeRot: -5, tapePos: { left: 30 },  cardRot: -1.5, parallaxY: [20, -20] as [number, number] },
  { id: "uiux",      label: "UI / UX",        techs: ["Figma", "Wireframing", "Responsive Design"],  tapeRot:  6, tapePos: { right: 28 }, cardRot:  1.5, parallaxY: [30, -30] as [number, number] },
  { id: "database",  label: "Database",       techs: ["MySQL"],                                       tapeRot: -4, tapePos: { left: 24 },  cardRot: -1,   parallaxY: [15, -25] as [number, number] },
  { id: "api",       label: "API Integration",techs: ["REST API", "Authentication", "Fetch"],         tapeRot:  5, tapePos: { right: 20 }, cardRot:  1,   parallaxY: [25, -15] as [number, number] },
];

function DashedArrow({ x1, y1, x2, y2, delay, inView }: { x1: string; y1: string; x2: string; y2: string; delay: number; inView: boolean }) {
  const uid = `${x1}${y1}${x2}${y2}`.replace(/%/g, "p");
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible" }}>
      <defs>
        <marker id={`mh-${uid}`} markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto">
          <path d="M1,1 L6,3.5 L1,6" fill="none" stroke="rgba(122,21,21,0.7)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
        <marker id={`mt-${uid}`} markerWidth="7" markerHeight="7" refX="3.5" refY="3.5" orient="auto-start-reverse">
          <path d="M1,1 L6,3.5 L1,6" fill="none" stroke="rgba(122,21,21,0.7)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      <motion.line
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke="rgba(122,21,21,0.55)" strokeWidth="1.5"
        strokeDasharray="7 5" strokeLinecap="round"
        markerEnd={`url(#mh-${uid})`} markerStart={`url(#mt-${uid})`}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ delay, duration: 0.75, ease: "easeInOut" }}
      />
    </svg>
  );
}

function NodeCard({ node, delay, inView, scrollYProgress }: { node: typeof NODES[0]; delay: number; inView: boolean; scrollYProgress: any }) {
  const rawY = useTransform(scrollYProgress, [0, 1], node.parallaxY);
  const y    = useSpring(rawY, { stiffness: 60, damping: 18 });

  return (
    <motion.div style={{ y }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.82, y: 16 }}
        animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ delay, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.05, rotate: 0, y: -8, boxShadow: "6px 14px 36px rgba(0,0,0,0.2)", transition: { duration: 0.28 } }}
        style={{ clipPath: TORN, background: "#EDE8DC", padding: "26px 22px", transform: `rotate(${node.cardRot}deg)`, boxShadow: "3px 5px 18px rgba(0,0,0,0.11)", position: "relative", cursor: "default" }}
      >
        <Tape w={52} rotate={node.tapeRot} top={-11} {...node.tapePos} />
        <div style={{ marginBottom: 10 }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700, color: "#1A1A18" }}>{node.label}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {node.techs.map((t) => (
            <span key={t} style={{ display: "inline-block", padding: "3px 9px", border: "1px solid rgba(26,26,24,0.6)", fontSize: "0.68rem", color: "#1A1A18" }}>{t}</span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Development() {
  const sectionRef = useRef(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  /* parallax layers at different speeds */
  const bgY       = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const centerRot = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2]);
  const centerY   = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const circle1Y  = useTransform(scrollYProgress, [0, 1], [-20, 40]);
  const circle2Y  = useTransform(scrollYProgress, [0, 1], [30, -20]);
  const headingY  = useTransform(scrollYProgress, [0, 0.4], [20, 0]);
  const headingOp = useTransform(scrollYProgress, [0, 0.15], [0, 1]);

  /* spring-smoothed center */
  const centerYSpring   = useSpring(centerY,   { stiffness: 50, damping: 16 });
  const centerRotSpring = useSpring(centerRot, { stiffness: 40, damping: 14 });

  return (
    <section id="development" ref={sectionRef} style={{ position: "relative", overflow: "hidden", background: "#E8E3D8" }}>

      {/* burgundy torn top */}
      <div style={{ background: "#7A1515", position: "relative", zIndex: 2 }}>
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 40 }}>
          <path d="M0,0 L0,16 C60,28 120,6 180,18 C240,30 300,8 360,20 C420,32 480,10 540,22 C600,34 660,8 720,18 C780,28 840,6 900,18 C960,30 1020,8 1080,20 C1140,32 1200,8 1260,20 C1320,32 1380,12 1440,22 L1440,0 Z" fill="#E8E3D8" />
        </svg>
      </div>

      {/* parallax graph paper background */}
      <motion.div style={{ y: bgY, position: "absolute", inset: "-10%", opacity: 0.45, pointerEvents: "none" }}>
        <div style={{
          width: "100%", height: "120%",
          backgroundImage: "linear-gradient(rgba(122,21,21,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(122,21,21,0.07) 1px,transparent 1px)",
          backgroundSize: "28px 28px",
        }} />
      </motion.div>

      {/* deco circles on parallax */}
      <motion.div style={{ y: circle1Y, position: "absolute", top: "18%", left: "3%", width: 130, height: 130, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.18)", pointerEvents: "none" }} />
      <motion.div style={{ y: circle2Y, position: "absolute", bottom: "14%", right: "4%", width: 90, height: 90, borderRadius: "50%", border: "1.5px dashed rgba(122,21,21,0.14)", pointerEvents: "none" }} />
      <motion.div style={{ y: useTransform(scrollYProgress, [0,1], [-10, 30]), position: "absolute", top: "55%", right: "10%", width: 50, height: 50, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.1)", pointerEvents: "none" }} />

      <div ref={ref} style={{ padding: "3.5rem 2rem 4rem", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>

        {/* heading */}
        <motion.div
          style={{ y: headingY, opacity: headingOp, display: "flex", alignItems: "baseline", gap: 10, marginBottom: "3.5rem" }}
        >
          <span className="hand" style={{ fontSize: "1.5rem", fontWeight: 700, fontStyle: "italic", color: "#7A1515" }}>02 /</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, color: "#1A1A18", letterSpacing: "-0.02em", lineHeight: 1 }}>
            DEVELOPMENT
          </h2>
        </motion.div>

        {/* mind-map grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 200px 1fr", gridTemplateRows: "1fr auto 1fr", gap: "2.5rem 3rem", alignItems: "center", justifyItems: "center", position: "relative", minHeight: 420 }}>

          {/* TL: Frontend */}
          <div style={{ width: "100%", maxWidth: 270, justifySelf: "end", alignSelf: "end" }}>
            <NodeCard node={NODES[0]} delay={0.55} inView={inView} scrollYProgress={scrollYProgress} />
          </div>
          <div />
          {/* TR: UI/UX */}
          <div style={{ width: "100%", maxWidth: 270, justifySelf: "start", alignSelf: "end" }}>
            <NodeCard node={NODES[1]} delay={0.65} inView={inView} scrollYProgress={scrollYProgress} />
          </div>

          <div />

          {/* CENTER: scroll-rotates and floats */}
          <motion.div
            style={{ y: centerYSpring, rotate: centerRotSpring, position: "relative", zIndex: 3 }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <Tape w={60} rotate={-5} top={-14} left={28} />
            <div style={{ position: "absolute", inset: -8, borderRadius: 4, background: "rgba(122,21,21,0.15)", filter: "blur(12px)", zIndex: -1 }} />
            <motion.div
              animate={{ boxShadow: ["5px 10px 36px rgba(122,21,21,0.35)", "5px 10px 50px rgba(122,21,21,0.55)", "5px 10px 36px rgba(122,21,21,0.35)"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{
                background: "linear-gradient(145deg, #8B1A1A 0%, #6B1111 100%)",
                width: 190, height: 190,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                textAlign: "center", padding: "1.5rem",
                position: "relative",
              }}
            >
              <div style={{ position: "absolute", inset: 8, border: "1px solid rgba(250,247,242,0.15)", pointerEvents: "none" }} />
              <svg width="36" height="28" viewBox="0 0 38 30" fill="none" style={{ marginBottom: 10 }}>
                <rect x="4" y="2" width="30" height="20" rx="2" stroke="#FAF7F2" strokeWidth="1.8" fill="none" />
                <path d="M0 24 C2 22 4 22 4 22 L34 22 C34 22 36 22 38 24 C38 26 36 28 34 28 L4 28 C2 28 0 26 0 24Z" fill="rgba(250,247,242,0.2)" stroke="#FAF7F2" strokeWidth="1.5" />
                <line x1="15" y1="28" x2="23" y2="28" stroke="#FAF7F2" strokeWidth="2" />
              </svg>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem", fontWeight: 900, color: "#FAF7F2", letterSpacing: "0.08em", marginBottom: 6, lineHeight: 1.1 }}>
                DEVELOPMENT
              </p>
              <div style={{ width: 28, height: 1, background: "rgba(250,247,242,0.35)", margin: "0 auto 8px" }} />
              <p className="hand" style={{ fontSize: "0.75rem", color: "rgba(250,247,242,0.72)", lineHeight: 1.45 }}>
                turning ideas into<br />meaningful experiences
              </p>
            </motion.div>
          </motion.div>

          <div />

          {/* BL: Database */}
          <div style={{ width: "100%", maxWidth: 270, justifySelf: "end", alignSelf: "start" }}>
            <NodeCard node={NODES[2]} delay={0.75} inView={inView} scrollYProgress={scrollYProgress} />
          </div>

          <div style={{ textAlign: "center" }}>
            <motion.span
              className="hand"
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.15, duration: 0.5 }}
              style={{ fontSize: "1.05rem", color: "#7A1515", fontWeight: 600, display: "inline-block", transform: "rotate(-3deg)" }}
            >
              let's build it!
            </motion.span>
          </div>

          {/* BR: API Integration */}
          <div style={{ width: "100%", maxWidth: 270, justifySelf: "start", alignSelf: "start" }}>
            <NodeCard node={NODES[3]} delay={0.85} inView={inView} scrollYProgress={scrollYProgress} />
          </div>

          {/* SVG arrows */}
          <div className="hidden lg:block" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <DashedArrow x1="50%" y1="50%" x2="26%" y2="20%" delay={0.6}  inView={inView} />
            <DashedArrow x1="50%" y1="50%" x2="74%" y2="20%" delay={0.7}  inView={inView} />
            <DashedArrow x1="50%" y1="50%" x2="26%" y2="80%" delay={0.8}  inView={inView} />
            <DashedArrow x1="50%" y1="50%" x2="74%" y2="80%" delay={0.9}  inView={inView} />
          </div>
        </div>
      </div>

      {/* burgundy torn bottom */}
      <div style={{ background: "#7A1515", position: "relative", zIndex: 2 }}>
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 40, transform: "scaleY(-1)" }}>
          <path d="M0,0 L0,16 C60,28 120,6 180,18 C240,30 300,8 360,20 C420,32 480,10 540,22 C600,34 660,8 720,18 C780,28 840,6 900,18 C960,30 1020,8 1080,20 C1140,32 1200,8 1260,20 C1320,32 1380,12 1440,22 L1440,0 Z" fill="#E8E3D8" />
        </svg>
      </div>
    </section>
  );
}
