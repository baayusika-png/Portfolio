import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Tape, Arrow, SectionHeading } from "./shared";

const SOCIALS = [
  { label: "Email",     val: "aayusikab@gmail.com",         href: "mailto:aayusikab@gmail.com" },
  { label: "GitHub",    val: "github.com/aayushika",         href: "#" },
  { label: "LinkedIn",  val: "linkedin.com/in/aayushika",    href: "#" },
  { label: "Instagram", val: "@aayushika",                   href: "#" },
];

const HEADING = "Let's build something together.";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });

  const formY    = useTransform(scrollYProgress, [0, 1], [60, -30]);
  const socialsY = useTransform(scrollYProgress, [0, 1], [40, -20]);
  const formYSp  = useSpring(formY,    { stiffness: 55, damping: 18 });
  const socialsYSp = useSpring(socialsY, { stiffness: 45, damping: 16 });
  const headingY = useTransform(scrollYProgress, [0, 0.4], [30, 0]);
  const bgOrbY   = useTransform(scrollYProgress, [0, 1], [-20, 40]);

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{ padding: "7rem 1.5rem 5rem", background: "#F2EBD9", position: "relative", overflow: "hidden" }}
    >
      {/* torn top */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 44, overflow: "hidden" }}>
        <svg viewBox="0 0 1440 44" preserveAspectRatio="none" style={{ width: "100%", height: "100%", display: "block" }}>
          <path d="M0,0 L0,22 C80,14 160,32 240,20 C320,8 400,26 480,16 C560,6 640,24 720,16 C800,8 880,26 960,18 C1040,10 1120,28 1200,18 C1280,8 1360,22 1440,16 L1440,0 Z" fill="#F5F0E8" />
        </svg>
      </div>

      {/* deco orb parallax */}
      <motion.div style={{ y: bgOrbY, position: "absolute", bottom: "10%", right: "2%", width: 160, height: 160, borderRadius: "50%", border: "1px dashed rgba(122,21,21,0.12)", pointerEvents: "none" }} />
      <motion.div style={{ y: useTransform(scrollYProgress,[0,1],[10,-25]), position: "absolute", top: "30%", left: "1%", width: 90, height: 90, borderRadius: "50%", border: "1px dashed rgba(150,120,80,0.14)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHeading n="07" title="Contact" />

        {/* letter-by-letter animated heading */}
        <motion.div style={{ y: headingY, opacity: useTransform(scrollYProgress, [0, 0.15], [0, 1]), marginBottom: "3.5rem" }}>
          <p className="hand" style={{ fontSize: "clamp(1.6rem, 4vw, 2.8rem)", color: "#7A1515", lineHeight: 1.25, transform: "rotate(-1deg)", display: "inline-block" }}>
            {HEADING.split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.02 * i, duration: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
                style={{ display: ch === " " ? "inline" : "inline-block" }}
              >
                {ch === " " ? " " : ch}
              </motion.span>
            ))}
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "4rem", alignItems: "start" }} className="md-stack">

          {/* form slides up on scroll */}
          <motion.div style={{ y: formYSp }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              className="paper-card"
              style={{ padding: "2.4rem", position: "relative", transform: "rotate(-0.5deg)" }}
            >
              <Tape w={66} rotate={-5} top={-14} left={34} />
              <p style={{ fontSize: "0.58rem", letterSpacing: "0.2em", color: "#A09890", marginBottom: "2rem" }}>SEND A MESSAGE</p>

              {sent ? (
                <div style={{ textAlign: "center", padding: "2.5rem 0" }}>
                  <p className="hand" style={{ fontSize: "1.8rem", color: "#7A1515", marginBottom: 8 }}>Message sent! ✦</p>
                  <p style={{ fontSize: "0.8rem", color: "#6B6560", fontWeight: 300 }}>I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: "1.8rem" }}>
                  {[
                    { id: "name",  label: "NAME",  type: "text",  placeholder: "Your name" },
                    { id: "email", label: "EMAIL", type: "email", placeholder: "your@email.com" },
                  ].map((f) => (
                    <div key={f.id}>
                      <label style={{ fontSize: "0.58rem", letterSpacing: "0.18em", color: "#A09890", display: "block", marginBottom: 4 }}>{f.label}</label>
                      <input className="paper-input" type={f.type} placeholder={f.placeholder} required />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: "0.58rem", letterSpacing: "0.18em", color: "#A09890", display: "block", marginBottom: 4 }}>MESSAGE</label>
                    <textarea className="paper-input" rows={4} placeholder="Tell me about your idea..." required style={{ resize: "none" }} />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.96 }}
                    style={{ alignSelf: "flex-start", padding: "0.72rem 2rem", background: "#7A1515", color: "#FAF7F2", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.12em" }}
                  >
                    Send Message →
                  </motion.button>
                </form>
              )}
            </motion.div>
          </motion.div>

          {/* socials slide in from right on scroll */}
          <motion.div style={{ y: socialsYSp }}>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: 4, marginBottom: "0.5rem" }}>
                <span className="hand" style={{ fontSize: "1.1rem", color: "#7A1515", lineHeight: 1.3, transform: "rotate(-2deg)", display: "inline-block" }}>
                  Have an idea?<br />Let's talk!
                </span>
                <Arrow style={{ marginTop: 4, opacity: 0.6 }} flip />
              </div>

              <p style={{ fontSize: "0.58rem", letterSpacing: "0.2em", color: "#A09890", marginBottom: "0.25rem" }}>FIND ME ONLINE</p>

              {SOCIALS.map((s, i) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true }}
                  className="paper-card"
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", textDecoration: "none" }}
                  whileHover={{ x: 8, transition: { duration: 0.2 } }}
                >
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: "0.58rem", letterSpacing: "0.14em", color: "#A09890", marginBottom: 1 }}>{s.label}</p>
                    <p style={{ fontSize: "0.8rem", color: "#1A1A18", fontWeight: 400 }}>{s.val}</p>
                  </div>
                  <span style={{ fontSize: "0.7rem", color: "#7A1515" }}>→</span>
                </motion.a>
              ))}

              <div className="hand paper-card" style={{ padding: "8px 14px", transform: "rotate(-1.5deg)", marginTop: 4, fontSize: "0.88rem", color: "#3A3834", display: "inline-block", alignSelf: "flex-start" }}>
                 Pokhara, Nepal
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
