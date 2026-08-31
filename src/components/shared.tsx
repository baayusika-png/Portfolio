import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function useReveal(margin = "-70px") {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: margin as any });
  return { ref, inView };
}

export function Reveal({
  children,
  delay = 0,
  from = "bottom",
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  delay?: number;
  from?: "bottom" | "left" | "right" | "none";
  className?: string;
  style?: React.CSSProperties;
}) {
  const { ref, inView } = useReveal();
  const initial = {
    opacity: 0,
    y: from === "bottom" ? 30 : 0,
    x: from === "left" ? -44 : from === "right" ? 44 : 0,
  };
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : initial}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function Tape({
  w = 58,
  rotate = 0,
  top,
  left,
  right,
  bottom,
}: {
  w?: number;
  rotate?: number;
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
}) {
  return (
    <div
      className="tape-strip"
      style={{ width: w, transform: `rotate(${rotate}deg)`, top, left, right, bottom }}
    />
  );
}

export function TornEdgeSVG({ fill = "#F5F0E8", flip = false }: { fill?: string; flip?: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        height: 44,
        overflow: "hidden",
        zIndex: 3,
        ...(flip ? { bottom: -43 } : { top: -43 }),
        transform: flip ? "scaleY(-1)" : undefined,
      }}
    >
      <svg viewBox="0 0 1440 44" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
        <path
          d={`M0,44 L0,20 C${[...Array(20)].map((_, i) => {
            const x1 = (i * 72);
            const x2 = x1 + 36;
            const y1 = 8 + Math.sin(i * 1.7) * 14;
            const y2 = 26 + Math.cos(i * 2.1) * 12;
            return `C${x1},${y1} ${x2},${y2} ${x2 + 36},${20 + Math.sin((i + 1) * 1.3) * 10}`;
          }).join(' ')} L1440,44 Z`}
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function Arrow({ style = {}, color = "#7A1515", flip = false }: { style?: React.CSSProperties; color?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 90 55"
      fill="none"
      style={{ width: 72, transform: flip ? "scaleX(-1)" : "none", ...style }}
    >
      <path d="M5 30 C22 8, 60 6, 80 24" stroke={color} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M72 14 L80 24 L68 27" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

export function SectionHeading({ n, title }: { n: string; title: string }) {
  return (
    <Reveal>
      <div className="flex items-baseline gap-4 mb-14">
        <span className="hand" style={{ fontSize: "1.15rem", color: "#7A1515", fontWeight: 700 }}>{n} /</span>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.4rem, 5.5vw, 4rem)",
            fontWeight: 900,
            color: "#1A1A18",
            letterSpacing: "-0.025em",
            lineHeight: 1,
          }}
        >
          {title}
        </h2>
      </div>
    </Reveal>
  );
}
