"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];

// Franja de celulares para los casos de apps (reemplaza al MacBook).
export default function PhonesBand({ phones, ink, bg, gutter, alt }) {
  const reduce = useReducedMotion();
  return (
    <section style={{ background: bg }} className={`${gutter} relative`} aria-label={alt}>
      <div className="mx-auto flex h-[clamp(230px,44vw,520px)] max-w-[1100px] items-start justify-center gap-[3vw] overflow-hidden pt-4 md:gap-10 md:pt-8">
        {phones.map((p, i) => (
          <motion.div
            key={`${p.src}-${i}`}
            initial={reduce ? false : { y: 90, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: reduce ? 0 : 0.9, ease: EASE, delay: i * 0.12 }}
            className="flex-none"
            style={{
              width: "clamp(104px, 25vw, 290px)",
              marginTop: i === 1 ? 0 : "clamp(14px, 4vw, 48px)",
              borderRadius: "clamp(16px, 3vw, 34px)",
              border: `clamp(3px, .6vw, 7px) solid ${ink}`,
              background: ink,
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0,0,0,.28)",
            }}
          >
            <Image src={p.src} width={p.w} height={p.h} alt={p.alt} priority={i === 1} sizes="(min-width:768px) 290px, 25vw" style={{ width: "100%", height: "auto", display: "block" }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}