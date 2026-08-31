import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { Tape, SectionHeading } from "./shared";

const PROJECTS = [
  {
    n: "01",
    name: "Pet Adoption Center",
    desc: "A responsive pet adoption platform connecting shelters with loving homes. Built with a modern UI for easy browsing and adoption requests.",
    techs: ["React", "JavaScript", "CSS", "PHP", "MySQL"],
    img: "https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=640&h=400&fit=crop&auto=format",
    alt: "Dog and cat in grass",
    rot: -3,
  },
  {
    n: "02",
    name: "Bakery & Café Website",
    desc: "A warm and modern bakery website with a welcoming, cozy aesthetic — designed to delight customers and showcase menu items beautifully.",
    techs: ["HTML", "CSS", "JavaScript"],
    img: "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=640&h=400&fit=crop&auto=format",
    alt: "Bread display in bakery",
    rot: 2,
  },
];

function ProjectCard({ p, index, sectionScroll }: { p: typeof PROJECTS[0]; index: number; sectionScroll: any }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  /* each card floats at its own independent speed */
  const rawY = useTransform(sectionScroll, [0, 1], index === 0 ? [30, -40] : [50, -20]);
  const y    = useSpring(rawY, { stiffness: 48, damping: 16 });

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60, rotate: p.rot }}
      animate={inView ? { opacity: 1, x: 0, rotate: hovered ? 0 : p.rot } : {}}
      transition={{ duration: 1, delay: 0.1 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <motion.div
        className="polaroid"
        animate={{
          y: hovered ? -20 : 0,
          boxShadow: hovered ? "10px 28px 64px rgba(0,0,0,0.3)" : "3px 5px 20px rgba(0,0,0,0.13)",
        }}
        transition={{ duration: 0.38 }}
        style={{ cursor: "pointer", position: "relative" }}
      >
        <Tape w={64} rotate={index % 2 === 0 ? -6 : 5} top={-14}
          left={index % 2 === 0 ? 32 : undefined}
          right={index % 2 !== 0 ? 32 : undefined}
        />

        <div style={{ overflow: "hidden", aspectRatio: "16/9", background: "#d5caba", position: "relative" }}>
          <motion.img
            src={p.img}
            alt={p.alt}
            animate={{ scale: hovered ? 1.1 : 1 }}
            transition={{ duration: 0.55 }}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "sepia(0.08) contrast(0.96)" }}
          />
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{ position: "absolute", inset: 0, background: "rgba(122,21,21,0.15)" }}
          />
          {/* project number badge */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.8 }}
            transition={{ duration: 0.25 }}
            style={{ position: "absolute", top: 10, left: 10, background: "#7A1515", padding: "4px 10px" }}
          >
            <span className="hand" style={{ color: "#FAF7F2", fontSize: "0.82rem", fontWeight: 700 }}>{p.n}</span>
          </motion.div>
        </div>

        <div style={{ paddingTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <span className="hand" style={{ fontSize: "0.9rem", color: "#7A1515", fontWeight: 700 }}>{p.n}</span>
            <motion.span
              animate={{ opacity: hovered ? 1 : 0.2, x: hovered ? 0 : -4 }}
              transition={{ duration: 0.25 }}
              style={{ fontSize: "0.68rem", color: "#7A1515", fontWeight: 500, letterSpacing: "0.06em" }}
            >
              View Project →
            </motion.span>
          </div>
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: "#1A1A18", marginBottom: 6, lineHeight: 1.2 }}>
            {p.name}
          </p>
          <p style={{ fontSize: "0.8rem", color: "#6B6560", lineHeight: 1.7, marginBottom: 12, fontWeight: 300 }}>
            {p.desc}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {p.techs.map((t) => (
              <span key={t} className="stag" style={{ fontSize: "0.62rem" }}>{t}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  /* background layers at different parallax speeds */
  const gridY    = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const circle1Y = useTransform(scrollYProgress, [0, 1], [-25, 45]);
  const circle2Y = useTransform(scrollYProgress, [0, 1], [15, -35]);
  const circle3Y = useTransform(scrollYProgress, [0, 1], [-10, 25]);
  const splatterY = useTransform(scrollYProgress, [0, 1], [20, -30]);
  const headingY = useTransform(scrollYProgress, [0, 0.4], [20, 0]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      style={{ padding: "7rem 1.5rem 8rem", background: "#F2EBD9", position: "relative", overflow: "hidden" }}
    >
      {/* torn top */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 44, overflow: "hidden" }}>
        <svg viewBox="0 0 1440 44" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
          <path d="M0,0 L0,20 C80,32 160,12 240,24 C320,36 400,14 480,26 C560,38 640,16 720,26 C800,36 880,14 960,22 C1040,30 1120,10 1200,22 C1280,34 1360,14 1440,24 L1440,0 Z" fill="#F5F0E8" />
        </svg>
      </div>

      {/* ── subtle graph-paper texture parallax ── */}
      <motion.div
        style={{
          y: gridY,
          position: "absolute", inset: "-10%", opacity: 0.35, pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(122,21,21,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(122,21,21,0.06) 1px,transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* ── large deco ring TL ── */}
      <motion.div style={{ y: circle1Y, position: "absolute", top: "-6%", left: "-4%", width: 320, height: 320, borderRadius: "50%", border: "1.5px dashed rgba(122,21,21,0.12)", pointerEvents: "none" }} />
      {/* ── medium ring BR ── */}
      <motion.div style={{ y: circle2Y, position: "absolute", bottom: "4%", right: "-3%", width: 220, height: 220, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.1)", pointerEvents: "none" }} />
      {/* ── small ring mid-left ── */}
      <motion.div style={{ y: circle3Y, position: "absolute", top: "45%", left: "2%", width: 80, height: 80, borderRadius: "50%", border: "1px dashed rgba(150,120,80,0.18)", pointerEvents: "none" }} />
      {/* ── tiny dot cluster TR ── */}
      <motion.div style={{ y: useTransform(scrollYProgress,[0,1],[-5,15]), position: "absolute", top: "18%", right: "5%", width: 40, height: 40, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.13)", pointerEvents: "none" }} />

      {/* ── hand-drawn diagonal rule lines ── */}
      <motion.svg
        style={{ y: splatterY, position: "absolute", top: "8%", right: "8%", opacity: 0.12, pointerEvents: "none" }}
        width="120" height="120" viewBox="0 0 120 120"
      >
        <line x1="0" y1="0" x2="120" y2="120" stroke="#7A1515" strokeWidth="1" strokeDasharray="6 4" />
        <line x1="20" y1="0" x2="120" y2="100" stroke="#7A1515" strokeWidth="1" strokeDasharray="6 4" />
        <line x1="40" y1="0" x2="120" y2="80" stroke="#7A1515" strokeWidth="1" strokeDasharray="6 4" />
      </motion.svg>

      {/* ── scatter dots bottom-left ── */}
      <motion.svg
        style={{ y: useTransform(scrollYProgress,[0,1],[10,-20]), position: "absolute", bottom: "10%", left: "5%", opacity: 0.14, pointerEvents: "none" }}
        width="80" height="60" viewBox="0 0 80 60"
      >
        {[[8,8],[24,20],[12,40],[40,8],[56,30],[70,15],[38,48]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="2.5" fill="#7A1515" />
        ))}
      </motion.svg>

      {/* ── hand-written annotation ── */}
      <motion.span
        className="hand"
        style={{
          y: useTransform(scrollYProgress,[0,1],[15,-15]),
          opacity: useTransform(scrollYProgress,[0.1,0.35],[0,1]),
          position: "absolute", top: "14%", left: "4%",
          fontSize: "0.88rem", color: "rgba(122,21,21,0.38)",
          transform: "rotate(-8deg)", display: "block", pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        built with care ✦
      </motion.span>
      <motion.span
        className="hand"
        style={{
          y: useTransform(scrollYProgress,[0,1],[20,-10]),
          opacity: useTransform(scrollYProgress,[0.15,0.4],[0,1]),
          position: "absolute", bottom: "14%", right: "6%",
          fontSize: "0.82rem", color: "rgba(122,21,21,0.3)",
          transform: "rotate(5deg)", display: "block", pointerEvents: "none",
          whiteSpace: "nowrap",
        }}
      >
        more coming...
      </motion.span>

      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div style={{ y: headingY, opacity: useTransform(scrollYProgress, [0, 0.15], [0, 1]) }}>
          <SectionHeading n="04" title="Projects" />
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "3.5rem", alignItems: "start" }} className="md-stack">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.n} p={p} index={i} sectionScroll={scrollYProgress} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          style={{ marginTop: "3rem", display: "flex", justifyContent: "flex-end" }}
        >
          <div className="hand paper-card" style={{ padding: "8px 18px", transform: "rotate(1.5deg)", fontSize: "0.88rem", color: "#7A1515" }}>
            more coming soon... ✦
          </div>
        </motion.div>
      </div>
    </section>
  );
}
