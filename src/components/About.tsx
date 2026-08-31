import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import profilePhoto from "../imports/nail.jpg";
import { Tape, SectionHeading } from "./shared";

const INFO_CARDS = [
  { label: "NAME", value: "Aayushika Bataju" },
  { label: "ROLE", value: "Developer & Designer" },
  { label: "LOCATION", value: "Pokhara, Nepal" },
  { label: "PHONE NUMBER", value: "9819140183" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  /* ── photo: floats up faster than scroll, gentle rotation ── */
  const photoRawY = useTransform(scrollYProgress, [0, 1], [60, -80]);
  const photoRawRot = useTransform(scrollYProgress, [0, 0.4, 1], [4, 2, -1]);
  const photoY = useSpring(photoRawY, { stiffness: 40, damping: 14 });
  const photoRot = useSpring(photoRawRot, { stiffness: 35, damping: 12 });
  const photoScale = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.92, 1, 1, 0.96],
  );

  /* ── annotations drift in opposite direction to photo ── */
  const annoY = useTransform(scrollYProgress, [0, 1], [-20, 40]);
  const annoOpacity = useTransform(scrollYProgress, [0.1, 0.35], [0, 1]);

  /* ── right column text layers at different speeds ── */
  const textY1 = useTransform(scrollYProgress, [0, 1], [40, -30]);
  const textY2 = useTransform(scrollYProgress, [0, 1], [55, -20]);
  const textY3 = useTransform(scrollYProgress, [0, 1], [70, -10]);

  /* ── background deco orb ── */
  const orbY = useTransform(scrollYProgress, [0, 1], [-30, 60]);
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.9]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="graph-light"
      style={{
        padding: "8rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── floating deco orb ── */}
      <motion.div
        style={{
          y: orbY,
          scale: orbScale,
          position: "absolute",
          top: "20%",
          right: "-5%",
          width: 280,
          height: 280,
          borderRadius: "50%",
          border: "1px dashed rgba(122,21,21,0.12)",
          pointerEvents: "none",
        }}
      />
      <motion.div
        style={{
          y: useTransform(scrollYProgress, [0, 1], [20, -40]),
          position: "absolute",
          bottom: "15%",
          left: "-3%",
          width: 160,
          height: 160,
          borderRadius: "50%",
          border: "1px dashed rgba(150,120,80,0.18)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* heading with slight upward drift */}
        <motion.div
          style={{
            y: useTransform(scrollYProgress, [0, 0.4], [20, 0]),
            opacity: useTransform(scrollYProgress, [0, 0.15], [0, 1]),
          }}
        >
          <SectionHeading n="01" title="About Me" />
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.3fr",
            gap: "4rem",
            alignItems: "start",
          }}
          className="md-stack"
        >
          {/* ── LEFT: spring-floating polaroid ─────────────────────── */}
          <div style={{ position: "relative" }}>
            <motion.div
              style={{ y: photoY, rotate: photoRot, scale: photoScale }}
            >
              <Tape w={72} rotate={-6} top={-14} left={40} />

              <div
                className="polaroid"
                style={{ maxWidth: 320, position: "relative" }}
              >
                {/* photo with inner zoom on scroll */}
                <div
                  style={{
                    overflow: "hidden",
                    aspectRatio: "3/4",
                    background: "#d8cfc0",
                  }}
                >
                  <motion.img
                    src={profilePhoto}
                    alt="Aayushika"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "center top",
                      filter: "sepia(0.1) contrast(0.98)",
                      scale: useTransform(
                        scrollYProgress,
                        [0, 0.5],
                        [1.08, 1],
                      ) as any,
                    }}
                  />
                </div>

                {/* polaroid caption */}
                <motion.p
                  className="hand"
                  style={{
                    textAlign: "center",
                    marginTop: 10,
                    fontSize: "1rem",
                    color: "#3A3834",
                    opacity: useTransform(
                      scrollYProgress,
                      [0.05, 0.25],
                      [0, 1],
                    ),
                  }}
                >
                  Aayushika Bataju ✦
                </motion.p>
              </div>

              {/* ── annotations drift opposite to photo ── */}
              <motion.span
                className="hand"
                style={{
                  y: annoY,
                  opacity: annoOpacity,
                  position: "absolute",
                  bottom: -10,
                  left: -96,
                  fontSize: "0.9rem",
                  color: "#7A1515",
                  transform: "rotate(-10deg)",
                  whiteSpace: "nowrap",
                  display: "block",
                }}
              >
                developer :)
              </motion.span>
              <motion.span
                className="hand"
                style={{
                  y: useTransform(annoY, (v) => -v * 0.6),
                  opacity: annoOpacity,
                  position: "absolute",
                  top: "38%",
                  left: -92,
                  fontSize: "0.82rem",
                  color: "#6B6560",
                  transform: "rotate(10deg)",
                  whiteSpace: "nowrap",
                  display: "block",
                }}
              >
                always learning ✦
              </motion.span>
              <motion.span
                className="hand"
                style={{
                  y: annoY,
                  opacity: annoOpacity,
                  position: "absolute",
                  top: "66%",
                  right: -84,
                  fontSize: "0.78rem",
                  color: "#7A1515",
                  transform: "rotate(-7deg)",
                  whiteSpace: "nowrap",
                  display: "block",
                }}
              >
                building things
              </motion.span>
            </motion.div>
          </div>

          {/* ── RIGHT: stacked parallax text layers ─────────────────── */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.8rem" }}
          >
            {/* bio — moves slowest */}
            <motion.div
              style={{
                y: textY1,
                opacity: useTransform(scrollYProgress, [0.05, 0.25], [0, 1]),
              }}
            >
              <p
                style={{
                  fontSize: "0.92rem",
                  lineHeight: 2,
                  color: "#3A3834",
                  fontWeight: 300,
                }}
              >
                A motivated and enthusiastic undergraduate student currently
                pursuing a Bachelor's degree in Informatics. I am passionate
                about software development, web development, mobile application
                development, and creating modern digital experiences. I enjoy
                learning new technologies and building practical projects using
                React and Flutter.
              </p>
            </motion.div>

            {/* info cards — medium speed */}
            <motion.div
              style={{
                y: textY2,
                opacity: useTransform(scrollYProgress, [0.12, 0.32], [0, 1]),
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.75rem",
                }}
              >
                {INFO_CARDS.map((c, i) => (
                  <motion.div
                    key={c.label}
                    className="paper-card"
                    style={{ padding: "0.8rem 1rem", position: "relative" }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.09, duration: 0.6 }}
                    viewport={{ once: true }}
                    whileHover={{
                      y: -4,
                      boxShadow: "3px 7px 20px rgba(0,0,0,0.12)",
                    }}
                  >
                    {i === 0 && <Tape w={44} rotate={4} top={-11} right={16} />}
                    <p
                      style={{
                        fontSize: "0.57rem",
                        letterSpacing: "0.18em",
                        color: "#A09890",
                        marginBottom: 3,
                      }}
                    >
                      {c.label}
                    </p>
                    <p
                      style={{
                        fontSize: "0.82rem",
                        fontWeight: 500,
                        color: "#1A1A18",
                      }}
                    >
                      {c.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* career objective — fastest */}
            <motion.div
              style={{
                y: textY3,
                opacity: useTransform(scrollYProgress, [0.18, 0.38], [0, 1]),
              }}
            >
              <div
                className="paper-card"
                style={{
                  padding: "1.4rem 1.6rem",
                  position: "relative",
                  transform: "rotate(-0.5deg)",
                }}
              >
                <Tape w={56} rotate={-5} top={-12} left={28} />
                <p
                  style={{
                    fontSize: "0.57rem",
                    letterSpacing: "0.18em",
                    color: "#A09890",
                    marginBottom: "0.7rem",
                  }}
                >
                  CAREER OBJECTIVE
                </p>
                <p
                  style={{
                    fontSize: "0.84rem",
                    lineHeight: 1.85,
                    color: "#3A3834",
                    fontWeight: 300,
                  }}
                >
                  To build a career in software development where I can apply my
                  technical knowledge, creativity, and problem-solving abilities
                  while continuously learning and growing.
                </p>
              </div>
            </motion.div>

            {/* skill tags */}
            <motion.div
              style={{
                y: textY3,
                opacity: useTransform(scrollYProgress, [0.22, 0.42], [0, 1]),
              }}
            >
              <p
                style={{
                  fontSize: "0.57rem",
                  letterSpacing: "0.18em",
                  color: "#A09890",
                  marginBottom: "0.6rem",
                }}
              >
                SKILLS
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {["HTML", "CSS", "JavaScript", "React", "Flutter"].map(
                  (s, i) => (
                    <motion.span
                      key={s}
                      className="stag"
                      initial={{ opacity: 0, scale: 0.75, y: 10 }}
                      whileInView={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        delay: 0.05 * i,
                        duration: 0.4,
                        type: "spring",
                        stiffness: 180,
                      }}
                      viewport={{ once: true }}
                      whileHover={{ y: -3, background: "rgba(122,21,21,0.06)" }}
                    >
                      {s}
                    </motion.span>
                  ),
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
