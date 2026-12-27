"use client";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";


const EASE = [0.76, 0, 0.24, 1];

const Chevron = ({ dir }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: dir === "left" ? "rotate(180deg)" : undefined }}>
    <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const arrowStyle = {
  width: 44,
  height: 44,
  borderRadius: 999,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  background: "rgba(255,255,255,.08)",
  border: "1px solid rgba(255,255,255,.16)",
  transition: "opacity .2s, background .2s",
};

const rgb = (hex) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
};

export default function StoryCards({ steps, images, active, onSelect, color, ink = "#06223F", reduce, stepLabel }) {
  const N = steps.length;
  const dur = reduce ? 0 : 0.7;
  const ulRef = useRef(null);
  const lis = useRef([]);
  const [offs, setOffs] = useState([]);

  useLayoutEffect(() => {
    const measure = () => setOffs(lis.current.map((el) => (el ? el.offsetLeft : 0)));
    measure();
    const ro = new ResizeObserver(measure);
    if (ulRef.current) ro.observe(ulRef.current);
    lis.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [N]);

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="relative -mr-8 min-h-0 flex-1 overflow-hidden sm:-mr-16 lg:-mr-24">
        <motion.ul
          ref={ulRef}
          className="relative flex h-full"
          style={{ width: "max-content" }}
          initial={false}
          animate={{ x: -(offs[active] || 0) }}
          transition={{ duration: dur, ease: EASE }}
        >
          {steps.map((s, n) => {
            const im = images[n] ?? images[0];
            const on = n === active;
            const contain = im.fit === "contain";
            return (
              <li key={n} ref={(el) => (lis.current[n] = el)} className="h-full flex-none pr-4 md:pr-5">
                <motion.div
                  className="h-full"
                  style={{ aspectRatio: im.ratio || "4 / 5", transformOrigin: "left center" }}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0.45, scale: on ? 1 : 0.95 }}
                  transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(n)}
                    aria-label={`${stepLabel} ${n + 1}: ${s.titulo}`}
                    aria-current={on ? "step" : undefined}
                    className="relative block h-full w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    style={{
                      borderRadius: 24,
                      background: im.bg || "#16171B",
                      boxShadow: on ? `inset 0 0 0 2px ${color}` : "inset 0 0 0 1px rgba(255,255,255,.1)",
                      transition: "box-shadow .4s",
                    }}
                  >
                    <Image
                      src={im.src}
                      alt=""
                      fill
                      sizes="(min-width:768px) 820px, 80vw"
                      unoptimized={im.src.endsWith(".svg")}
                      className={contain ? "p-5 pb-24 md:p-7 md:pb-28" : ""}
                      style={{ objectFit: im.fit || "cover", objectPosition: im.pos || "center" }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{ background: `linear-gradient(to top, rgba(${rgb(ink)},.95) 0%, rgba(${rgb(ink)},.72) 20%, rgba(${rgb(ink)},0) 46%)` }}
                    />
                    <span className="absolute inset-x-0 bottom-0 block p-4 md:p-6" style={{ fontFamily: "Geist" }}>
                      <span className="block" style={{ color: "rgba(255,255,255,.78)", fontSize: 12, fontWeight: 500, letterSpacing: "0.4px", textTransform: "uppercase" }}>
                        {stepLabel} {String(n + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-1 block" style={{ color: "#fff", fontSize: "clamp(17px,1.6vw,22px)", fontWeight: 600, letterSpacing: "-0.6px", lineHeight: 1.15 }}>
                        {s.titulo}
                      </span>
                    </span>
                  </button>
                </motion.div>
              </li>
            );
          })}
        </motion.ul>
      </div>

      <div className="hidden justify-end gap-2 md:flex">
        <button type="button" onClick={() => onSelect(active - 1)} disabled={active === 0} aria-label={`${stepLabel} ${active}`} style={{ ...arrowStyle, opacity: active === 0 ? 0.35 : 1 }}>
          <Chevron dir="left" />
        </button>
        <button type="button" onClick={() => onSelect(active + 1)} disabled={active === N - 1} aria-label={`${stepLabel} ${active + 2}`} style={{ ...arrowStyle, opacity: active === N - 1 ? 0.35 : 1 }}>
          <Chevron dir="right" />
        </button>
      </div>
    </div>
  );
}