"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";


const OPEN = 9; // inclinación final de la cámara (°); la tapa termina en +OPEN para quedar de frente
const LID_RATIO = 100 / 64.5; // ancho / alto de la tapa
const DECK_RATIO = 100 / 71; // ancho / fondo del teclado
const SCREEN_RATIO = 10 / 16; // pantalla 16:10

/* ───────── materiales ───────── */
const ALU = "linear-gradient(180deg,#A9ABB1 0%,#94969C 50%,#7F8187 100%)";
const ALU_SHEEN = "radial-gradient(120% 70% at 50% 0%,rgba(255,255,255,.28),rgba(255,255,255,0) 62%)";
const RIM = "inset 0 0 0 1px rgba(255,255,255,.38), inset 0 1.5px 0 rgba(255,255,255,.55)";

/* ───────── teclado ───────── */
const k = (a, b, u = 1, al) => ({ a, b, u, al });
const mod = (t, u, al = "bl") => ({ a: t, u, al, mod: true });

const ROWS = [
  {
    h: "3.8cqw",
    keys: [
      mod("esc", 1.5),
      ...Array.from({ length: 12 }, (_, i) => ({ a: `F${i + 1}`, u: 1, fn: true })),
      { a: "", u: 1.5, touch: true },
    ],
  },
  {
    keys: [
      k("~", "`"), k("!", "1"), k("@", "2"), k("#", "3"), k("$", "4"), k("%", "5"), k("^", "6"),
      k("&", "7"), k("*", "8"), k("(", "9"), k(")", "0"), k("_", "-"), k("+", "="),
      mod("delete", 2, "br"),
    ],
  },
  {
    keys: [
      mod("tab", 1.5),
      ..."QWERTYUIOP".split("").map((c) => k(c)),
      k("{", "["), k("}", "]"), k("|", "\\", 1.5),
    ],
  },
  {
    keys: [
      mod("caps lock", 1.75),
      ..."ASDFGHJKL".split("").map((c) => k(c)),
      k(":", ";"), k('"', "'"),
      mod("return", 2.25, "br"),
    ],
  },
  {
    keys: [
      mod("shift", 2.25),
      ..."ZXCVBNM".split("").map((c) => k(c)),
      k("<", ","), k(">", "."), k("?", "/"),
      mod("shift", 2.75, "br"),
    ],
  },
  {
    keys: [
      mod("fn", 1, "br"), mod("control", 1), mod("option", 1), mod("command", 1.25, "br"),
      { a: "", u: 5.5 },
      mod("command", 1.25, "bl"), mod("option", 1),
      { arrows: true, u: 3 },
    ],
  },
];

const keyBase = {
  minWidth: 0,
  height: "100%",
  position: "relative",
  borderRadius: "0.55cqw",
  background: "linear-gradient(180deg,#1E1F24 0%,#101114 100%)",
  boxShadow: "inset 0 0.12cqw 0 rgba(255,255,255,.09), 0 0.2cqw 0 #000",
  color: "rgba(236,239,246,.82)",
    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
  lineHeight: 1,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.25cqw",
  overflow: "hidden",
  boxSizing: "border-box",
};

function Key({ d }) {
  if (d.arrows) {
    const small = { ...keyBase, flex: 1, height: "100%", fontSize: "0.9cqw" };
    return (
      <div style={{ flex: `${d.u} 1 0`, minWidth: 0, display: "flex", gap: "0.5cqw", alignItems: "flex-end" }}>
        <div style={{ ...small, height: "50%" }}>◀</div>
        <div style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", gap: "0.3cqw" }}>
          <div style={{ ...small, height: "auto", flex: 1 }}>▲</div>
          <div style={{ ...small, height: "auto", flex: 1 }}>▼</div>
        </div>
        <div style={{ ...small, height: "50%" }}>▶</div>
      </div>
    );
  }
  const st = { ...keyBase, flex: `${d.u} 1 0` };
  if (d.mod) {
    st.fontSize = "0.8cqw";
    st.alignItems = d.al === "br" ? "flex-end" : "flex-start";
    st.justifyContent = "flex-end";
    st.padding = "0 0.7cqw 0.6cqw";
    st.whiteSpace = "nowrap";
  } else if (d.fn) {
    st.fontSize = "0.8cqw";
    st.color = "rgba(236,239,246,.6)";
  } else if (d.touch) {
    st.alignItems = "center";
  } else if (d.b) {
    st.fontSize = "1.15cqw";
  } else {
    st.fontSize = "1.45cqw";
    st.fontWeight = 500;
  }
  return (
    <div style={st}>
      {d.touch ? (
        <span style={{ width: "2.4cqw", height: "2.4cqw", borderRadius: "50%", background: "radial-gradient(#0B0B0D 55%,#1A1B1F 56% 100%)", boxShadow: "0 0 0 0.15cqw rgba(255,255,255,.06)" }} />
      ) : (
        <>
          {d.b ? <span>{d.a}</span> : null}
          {d.b ? <span>{d.b}</span> : d.a ? <span>{d.a}</span> : null}
        </>
      )}
    </div>
  );
}

function Keyboard() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "11%",
        right: "11%",
        top: "6.5%",
        containerType: "inline-size",
        borderRadius: 7,
        background: "#050506",
        boxShadow: "inset 0 0 0 1px #000, 0 1px 0 rgba(255,255,255,.28), 0 -1px 0 rgba(0,0,0,.25)",
      }}
    >
      <div style={{ padding: "1.2cqw", display: "flex", flexDirection: "column", gap: "0.5cqw" }}>
        {ROWS.map((r, i) => (
          <div key={i} style={{ display: "flex", gap: "0.5cqw", height: r.h || "6cqw" }}>
            {r.keys.map((d, j) => (
              <Key key={j} d={d} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const grille = {
  position: "absolute",
  top: "8%",
  height: "38%",
  width: "6.2%",
  backgroundImage: "radial-gradient(circle,#26272B 0.9px,transparent 1.1px)",
  backgroundSize: "4px 4px",
  opacity: 0.9,
};

export default function MacbookScroll({ src, w, h, alt, bg, label }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const lid = useTransform(p, [0.03, 0.33], reduce ? [OPEN, OPEN] : [-90, OPEN]);
  const tilt = useTransform(p, [0.03, 0.33], reduce ? [OPEN, OPEN] : [24, OPEN]);
  const sceneRotate = useTransform(tilt, (v) => -v);
  const lower = useTransform(p, [0.03, 0.33], reduce ? ["-3%", "-3%"] : ["-68%", "-3%"]);
  const deckDetail = useTransform(lid, [-90, -62], [0, 1]);
  const lift = useTransform(lid, [-90, -72], ["-4%", "0%"]);
  const shift = -(1 - SCREEN_RATIO / (h / w)) * 100; // % del alto de la captura que sobra
  const shot = useTransform(p, [0.37, 0.63], reduce ? ["0%", "0%"] : ["0%", `${shift}%`]);
  const glare = useTransform(p, [0.2, 0.33], reduce ? [0, 0] : [0.55, 0]);

  return (
    <section
      ref={ref}
      aria-label={label}
      style={{ background: bg, height: reduce ? "auto" : "400svh", position: "relative" }}
    >
      <div
        className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden pb-4 pt-14"
        style={reduce ? { position: "static", height: "auto", padding: "48px 0 80px" } : undefined}
      >
        <motion.div style={{ width: "min(1100px, 94vw, calc((100svh - 170px) * 1.25))", perspective: 4600, y: lower }}>
          <motion.div
            style={{
              rotateX: sceneRotate,
              transformStyle: "preserve-3d",
              transformOrigin: "50% 80.6%",
              position: "relative",
              aspectRatio: "100 / 80",
            }}
          >
            {/* sombra de contacto */}
            <div
              aria-hidden="true"
              style={{ position: "absolute", left: "3%", right: "3%", bottom: "-2%", height: "6%", borderRadius: "50%", background: "rgba(0,30,40,.6)", filter: "blur(22px)" }}
            />

            {/* bisagra */}
            <div style={{ position: "absolute", left: 0, right: 0, top: "80.6%", height: 0, transformStyle: "preserve-3d" }}>
              {/* teclado (plano horizontal) */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: "100%",
                  aspectRatio: DECK_RATIO,
                  transformOrigin: "50% 0%",
                  transform: "rotateX(90deg)",
                  transformStyle: "preserve-3d",
                  borderRadius: "0 0 3% 3% / 0 0 4% 4%",
                  background: `${ALU_SHEEN}, ${ALU}`,
                  boxShadow: RIM,
                }}
              >
                <motion.div aria-hidden="true" style={{ position: "absolute", inset: 0, opacity: deckDetail }}>
                {/* barra de la bisagra */}
                <div aria-hidden="true" style={{ position: "absolute", left: "5%", right: "5%", top: 0, height: "2.2%", borderRadius: "0 0 6px 6px", background: "linear-gradient(#17181B,#2B2C31 60%,#111214)" }} />
                {/* altavoces */}
                <div aria-hidden="true" style={{ ...grille, left: "2.6%" }} />
                <div aria-hidden="true" style={{ ...grille, right: "2.6%" }} />
                <Keyboard />
                {/* trackpad */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: "32%",
                    right: "32%",
                    bottom: "7%",
                    height: "25%",
                    borderRadius: 10,
                    background: "linear-gradient(180deg,#9C9EA4,#92949A)",
                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,.22), inset 0 1px 0 rgba(255,255,255,.35), 0 1px 0 rgba(255,255,255,.25)",
                  }}
                />
                </motion.div>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "100%",
                    width: "100%",
                    aspectRatio: "100 / 1.7",
                    transformOrigin: "50% 0%",
                    transform: "rotateX(-90deg)",
                    borderRadius: "0 0 14px 14px / 0 0 10px 10px",
                    background: "linear-gradient(#8D8F95,#63656B)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,.4)",
                  }}
                >
                  <div style={{ position: "absolute", left: "50%", top: 0, width: "15%", height: "55%", transform: "translateX(-50%)", borderRadius: "0 0 10px 10px", background: "linear-gradient(#4D4F54,#7A7C82)" }} />
                </div>
              </div>

              {/* tapa */}
              <motion.div
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: "100%",
                  aspectRatio: LID_RATIO,
                  transformOrigin: "50% 100%",
                  transformStyle: "preserve-3d",
                  rotateX: lid,
                  y: lift,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    background: "#060607",
                    borderRadius: "2.2% 2.2% 0.6% 0.6% / 3.4% 3.4% 0.9% 0.9%",
                    padding: "1.5% 1.5% 2.6%",
                    boxShadow: "inset 0 0 0 1.5px #2C2C30, 0 0 0 1px rgba(255,255,255,.18)",
                  }}
                >
                  <div aria-hidden="true" style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "11%", height: "3.2%", background: "#060607", borderRadius: "0 0 8px 8px", zIndex: 2 }} />
                  <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 10", background: "#fff", overflow: "hidden", borderRadius: 4 }}>
                    <motion.div style={{ y: shot }}>
                      <Image
                        src={src}
                        width={w}
                        height={h}
                        alt={alt}
                        priority
                        quality={100}
                        sizes="(min-width:1024px) 920px, 92vw"
                        style={{ width: "100%", height: "auto", display: "block" }}
                      />
                    </motion.div>
                    <motion.div
                      aria-hidden="true"
                      style={{ opacity: glare, position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(135deg,rgba(255,255,255,.6) 0%,rgba(255,255,255,0) 55%)" }}
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: 0,
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    background: `${ALU_SHEEN}, ${ALU}`,
                    borderRadius: "2.2% 2.2% 0.6% 0.6% / 3.4% 3.4% 0.9% 0.9%",
                    boxShadow: RIM,
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}