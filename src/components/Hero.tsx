import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import profilePhoto from "../imports/nail.jpg";
import { Tape, Arrow } from "./shared";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  /* parallax layers at different speeds */
  const nameY      = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const subY       = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const photoY     = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const photoRot   = useTransform(scrollYProgress, [0, 1], [-5, 4]);
  const photoScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.88]);
  const bgY        = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const decoOpacity= useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const ctaY       = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade       = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  /* spring-smooth the photo for a floaty feel */
  const springY   = useSpring(photoY,   { stiffness: 60, damping: 18 });
  const springRot = useSpring(photoRot, { stiffness: 50, damping: 16 });

  return (
    <section
      id="home"
      ref={ref}
      className="graph"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}
    >
      {/* ── background deco layer (slowest) ─────────────── */}
      <motion.div style={{ y: bgY, opacity: fade }} className="pointer-events-none" aria-hidden>
        <div style={{ position: "absolute", top: "8%", right: "3%", width: 220, height: 220, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.16)" }} />
        <div style={{ position: "absolute", bottom: "12%", left: "2%", width: 140, height: 140, borderRadius: "50%", border: "1px dashed rgba(150,120,80,0.2)" }} />
        <div style={{ position: "absolute", top: "55%", right: "8%", width: 70, height: 70, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.1)" }} />
        <span className="hand" style={{ position: "absolute", top: "16%", left: "5%", fontSize: "0.85rem", color: "rgba(122,21,21,0.28)", transform: "rotate(-9deg)" }}>
          est. ✦
        </span>
        <span className="hand" style={{ position: "absolute", bottom: "22%", right: "5%", fontSize: "0.78rem", color: "rgba(150,120,80,0.32)", transform: "rotate(7deg)" }}>
          Pokhara, Nepal
        </span>
      </motion.div>

      {/* ── main grid ───────────────────────────────────── */}
      <div
        style={{
          maxWidth: 1280, margin: "0 auto",
          padding: "8rem 1.5rem 4rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "center",
          width: "100%",
        }}
        className="flex-col-mobile"
      >

        {/* ── LEFT: name + intro ─────────────────────────── */}
        <div style={{ position: "relative" }}>

          {/* NAME — fastest parallax, staggered letter reveal */}
          <motion.div style={{ y: nameY }}>
            <div style={{ lineHeight: 0.88, marginBottom: "1.8rem" }}>
              {/* AAYUSIKA — black */}
              <motion.h1
                initial={{ opacity: 0, y: 48, skewY: 4 }}
                animate={{ opacity: 1, y: 0, skewY: 0 }}
                transition={{ delay: 0.35, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(3.2rem, 10vw, 7.5rem)",
                  fontWeight: 900,
                  color: "#1A1A18",
                  letterSpacing: "-0.035em",
                  lineHeight: 1,
                  display: "block",
                }}
              >
                AAYUSIKA
              </motion.h1>

              {/* BATAJU — red */}
              <motion.span
                initial={{ opacity: 0, y: 56, skewY: 4 }}
                animate={{ opacity: 1, y: 0, skewY: 0 }}
                transition={{ delay: 0.55, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(3.2rem, 10vw, 7.5rem)",
                  fontWeight: 900,
                  fontStyle: "italic",
                  color: "#7A1515",
                  letterSpacing: "-0.035em",
                  lineHeight: 1,
                  display: "block",
                }}
              >
                BATAJU
              </motion.span>
            </div>
          </motion.div>

          {/* divider line animates in */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: 1.5, background: "linear-gradient(90deg,#7A1515,rgba(122,21,21,0.1))", width: 100, marginBottom: "1.4rem", transformOrigin: "left" }}
          />

          {/* sub — medium parallax */}
          <motion.div style={{ y: subY }}>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.78, duration: 0.7 }}
              className="hand"
              style={{ fontSize: "1.25rem", color: "#7A1515", fontWeight: 600, marginBottom: "0.6rem" }}
            >
              Creative Developer &amp; Designer.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              style={{ fontSize: "0.85rem", lineHeight: 1.9, color: "#3A3834", fontWeight: 300, maxWidth: 380, marginBottom: "2rem" }}
            >
              Passionate about web development, UI/UX, problem solving, and
              continuously learning new technologies to build meaningful digital experiences.
            </motion.p>
          </motion.div>

          {/* CTAs — slower parallax */}
          <motion.div style={{ y: ctaY, opacity: fade }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.6 }}
              style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: "0.8rem" }}
            >
              <a
                href="#projects"
                style={{
                  padding: "0.72rem 1.6rem", background: "#7A1515", color: "#FAF7F2",
                  fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.12em",
                  textDecoration: "none", display: "inline-block", transition: "all 0.25s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#9B2020"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "#7A1515"; }}
              >
                Explore My Work →
              </a>
              <a
                href="#contact"
                className="paper-card"
                style={{
                  padding: "0.7rem 1.5rem", fontSize: "0.7rem", fontWeight: 500,
                  letterSpacing: "0.12em", color: "#1A1A18", textDecoration: "none",
                  display: "inline-block", transition: "all 0.25s",
                }}
              >
                Let's Connect
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.35 }}
              style={{ opacity: decoOpacity as any }}
            >
              <Arrow style={{ marginLeft: 8, opacity: 0.5 }} />
            </motion.div>
          </motion.div>
        </div>

        {/* ── RIGHT: photo with spring parallax ──────────── */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -5 }}
            transition={{ delay: 0.6, duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: springY, rotate: springRot, scale: photoScale, position: "relative" }}
          >
            <Tape w={68} rotate={-7} top={-14} left={70} />

            <div className="polaroid" style={{ width: "clamp(200px, 28vw, 300px)", position: "relative" }}>
              <div style={{ overflow: "hidden", aspectRatio: "1/1.1", background: "#ddd5c5" }}>
                <img
                  src={profilePhoto}
                  alt="Aayushika"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", filter: "sepia(0.12) contrast(0.97)" }}
                />
              </div>
              <p className="hand" style={{ textAlign: "center", marginTop: 8, fontSize: "0.95rem", color: "#3A3834" }}>
                Aayushika, 2026 ✦
              </p>
            </div>

            {/* floating annotations — fade with scroll */}
            <motion.span
              style={{ opacity: decoOpacity }}
              className="hand"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.5 }}
            >
              <span style={{ position: "absolute", bottom: -12, left: -92, fontSize: "0.9rem", color: "#7A1515", transform: "rotate(-10deg)", whiteSpace: "nowrap", display: "block" }}>
                that's me :)
              </span>
            </motion.span>

            <motion.div
              style={{ opacity: decoOpacity }}
              className="hand paper-card"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.25, duration: 0.5 }}
            >
              <span style={{ position: "absolute", top: "30%", right: -106, padding: "5px 12px", transform: "rotate(6deg)", fontSize: "0.78rem", color: "#3A3834", whiteSpace: "nowrap", display: "block", background: "#F2EBD9", border: "1px solid rgba(150,120,80,0.22)", boxShadow: "2px 3px 10px rgba(0,0,0,0.08)" }}>
                developer 
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* torn bottom */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 44, overflow: "hidden", zIndex: 2 }}>
        <svg viewBox="0 0 1440 44" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
          <path d="M0,44 L0,22 C72,34 144,10 216,22 C288,34 360,12 432,24 C504,36 576,14 648,22 C720,30 792,8 864,18 C936,28 1008,6 1080,16 C1152,26 1224,8 1296,20 C1344,28 1392,16 1440,22 L1440,44 Z" fill="#F2EBD9" />
        </svg>
      </div>

      {/* animated scroll cue */}
      <motion.div
        style={{ opacity: decoOpacity, position: "absolute", bottom: 52, left: "50%", x: "-50%", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
      >
        <span style={{ fontSize: "0.58rem", letterSpacing: "0.22em", color: "#6B6560", fontWeight: 500 }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 1, height: 32, background: "linear-gradient(to bottom, #7A1515, transparent)" }}
        />
      </motion.div>
    </section>
  );
}
