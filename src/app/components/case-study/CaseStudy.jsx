"use client";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getCase } from "@/data/case-studies";
import { useCaseTransition } from "./CaseTransition";
import MacbookScroll from "./MacbookScroll";
import PhonesBand from "./PhonesBand";
import StoryCards from "./StoryCards";
import ScreensSlider from "./ScreensSlider";

const EASE = [0.76, 0, 0.24, 1];
const GUTTER = "px-8 sm:px-16 lg:px-24";
const CALENDLY = "https://calendly.com/brayanalbadam/business";
const EMAIL = "brayanalbadam@gmail.com";

const btnBase =
  "inline-flex items-center justify-center font-['Geist'] font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";
const btnStyle = { fontSize: "14px", height: "46px", padding: "0 28px", borderRadius: "10px" };

/* ───────────────────────── Texto que se revela palabra por palabra ───────────────────────── */
const Word = ({ text, progress, range }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <span style={{ display: "inline-block", marginRight: "0.28em" }}>
      <motion.span style={{ opacity, display: "inline-block" }}>{text}</motion.span>
    </span>
  );
};

const RevealText = ({ text, style }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const one = useMotionValue(1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = (text || "").split(" ");
  return (
    <p ref={ref} style={style} aria-label={text}>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word
            key={i}
            text={w}
            progress={reduce ? one : scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
};

/* ───────────────────────── Portada ───────────────────────── */
function Cover({ t, ui, data }) {
  const reduce = useReducedMotion();
  const meta = data.meta.map((k) => [k, t(k)]);

  return (
    <section style={{ background: data.color, color: data.ink }} className="relative pb-8 pt-28 md:pb-12 md:pt-36">
      <div className={GUTTER}>
        <Link href="/#Proyectos" className="inline-block underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current" style={{ fontSize: 15, fontWeight: 500, minHeight: 44, lineHeight: "44px" }}>
          {ui("volver")}
        </Link>

        <div className="mt-10 overflow-hidden md:mt-16" style={{ paddingBottom: "0.14em" }}>
          <motion.h1
            initial={reduce ? false : { y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, ease: EASE, delay: 0.1 }}
            className="font-['Geist'] font-bold"
            style={{ fontSize: "clamp(56px,12vw,168px)", lineHeight: 0.95, letterSpacing: "-0.055em" }}
          >
            {t("name")}
          </motion.h1>
        </div>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[5fr_7fr] md:gap-12">
          <p className="font-['Geist']" style={{ fontSize: 16, fontWeight: 500, letterSpacing: "-0.3px", lineHeight: 1.55, maxWidth: "52ch" }}>
            {t("tagline")}
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 content-start">
            {meta.map(([k, v]) => (
              <div key={k} className={k === "herramientas" || k === "region" ? "col-span-2 sm:col-span-1" : ""}>
                <dt style={{ fontSize: 13, fontWeight: 500 }}>{ui(k)}</dt>
                <dd style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.2px", marginTop: 2 }}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── El reto ───────────────────────── */
function Challenge({ t, overlap }) {
  return (
    <section
      className={`${GUTTER} relative rounded-t-[40px] pb-16 pt-20 md:pb-24 md:pt-28`}
      style={{ background: "#0C0C0E", zIndex: 2, marginTop: overlap ? "-100svh" : -40, boxShadow: "0 -24px 60px rgba(0,0,0,.35)" }}
    >
      <div className="grid gap-8 md:grid-cols-[2fr_3fr] md:gap-16">
        <h2 className="font-['Geist'] font-bold" style={{ color: "#fff", fontSize: "clamp(32px,5vw,48px)", letterSpacing: "-2px", lineHeight: 1.05 }}>
          {t("retoTitulo")}
        </h2>
        <RevealText
          text={t("reto")}
          style={{ color: "#fff", fontFamily: "Geist", fontSize: "clamp(20px,2.3vw,30px)", fontWeight: 500, letterSpacing: "-1px", lineHeight: 1.3 }}
        />
      </div>
    </section>
  );
}

/* ───────────────────────── Proceso: pasos + slider de tarjetas ───────────────────────── */
function Story({ t, ui, data }) {
  const steps = t.raw("pasos");
  const N = steps.length;
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.max(0, Math.min(N - 1, Math.floor(v * N * 0.999)))));

  const goTo = (n) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (total * (n + 0.5)) / N, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section ref={ref} style={{ background: "#0C0C0E", height: `calc(${N} * 38svh + 100svh)`, position: "relative", zIndex: 2 }}>
      <div className={`${GUTTER} sticky top-0 flex h-[100svh] flex-col justify-center gap-4 pt-20 md:grid md:grid-cols-[5fr_7fr] md:items-center md:gap-16 md:pt-16`}>
        <div className="order-2 md:order-1">
          <h2 className="font-['Geist'] font-bold" style={{ color: "#fff", fontSize: "clamp(28px,4.2vw,48px)", letterSpacing: "-2px", lineHeight: 1.05 }}>
            {t("storyTitulo")}
          </h2>
          <ul className="mt-5 md:mt-8" style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}>
            {steps.map((s, n) => {
              const on = n === active;
              return (
                <li key={n} style={{ borderBottom: "1px solid rgba(255,255,255,.12)" }}>
                  <button
                    type="button"
                    onClick={() => goTo(n)}
                    aria-label={`${ui("pasoAria")} ${n + 1}: ${s.titulo}`}
                    aria-current={on ? "step" : undefined}
                    className="w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    style={{ minHeight: 44, padding: "10px 0", color: on ? (data.accent || data.color) : "#9CA3AF", fontFamily: "Geist", fontSize: 18, fontWeight: 600, letterSpacing: "-0.5px", transition: "color .3s" }}
                  >
                    {s.titulo}
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.p
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                        style={{ overflow: "hidden", color: "#9CA3AF", fontFamily: "Geist", fontSize: 15, lineHeight: 1.5, maxWidth: "46ch" }}
                      >
                        <span style={{ display: "block", paddingBottom: 14 }}>{s.texto}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="order-1 h-[30svh] min-h-[190px] md:order-2 md:h-[68vh]">
          <StoryCards steps={steps} images={data.storyImages} active={active} onSelect={(n) => goTo(Math.max(0, Math.min(N - 1, n)))} color={data.accent || data.color} ink={data.shade || data.ink} reduce={reduce} stepLabel={ui("pasoAria")} />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Decisiones ───────────────────────── */
function Decisions({ t }) {
  const items = t.raw("decisiones");
  return (
    <section className={`${GUTTER} relative py-16 md:py-28`} style={{ background: "#0C0C0E", zIndex: 2 }}>
      <h2 className="font-['Geist'] font-bold" style={{ color: "#fff", fontSize: "clamp(32px,5vw,48px)", letterSpacing: "-2px", lineHeight: 1.05 }}>
        {t("decisionesTitulo")}
      </h2>
      <ul className="mt-12 md:mt-16" style={{ borderTop: "1px solid rgba(255,255,255,.12)" }}>
        {items.map((d, i) => (
          <li key={i} className="grid gap-3 py-8 md:grid-cols-[2fr_3fr] md:gap-16 md:py-10" style={{ borderBottom: "1px solid rgba(255,255,255,.12)" }}>
            <h3 className="font-['Geist']" style={{ color: "#fff", fontSize: "clamp(20px,2.4vw,28px)", fontWeight: 600, letterSpacing: "-1px", lineHeight: 1.15, maxWidth: "20ch" }}>{d.titulo}</h3>
            <p className="font-['Geist']" style={{ color: "#9CA3AF", fontSize: "clamp(16px,1.4vw,18px)", lineHeight: 1.6, maxWidth: "52ch" }}>{d.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────────────────── Pantallas reales ───────────────────────── */
function Screens({ t, ui, data }) {
  return (
    <section className={`${GUTTER} relative pb-16 md:pb-28`} style={{ background: "#0C0C0E", zIndex: 2 }}>
      <ScreensSlider
        images={data.images}
        label={ui(data.screensLabel === "diseno" ? "pantallasDiseno" : "pantallas")}
        altPrefix={`${t("name")} — ${ui("pantallas")}`}
        prevLabel={`${ui("pantallas")} ←`}
        nextLabel={`${ui("pantallas")} →`}
      />
    </section>
  );
}

/* ───────────────────────── Cierre ───────────────────────── */
function Closing({ t, ui, data }) {
  const items = t.raw("entregables");
  const primary = { ...btnStyle, backgroundColor: "#ffffff", color: "#08090B" };
  const secondary = { ...btnStyle, border: "1px solid rgba(255,255,255,.28)", color: "#fff" };
  return (
    <section className={`${GUTTER} relative py-16 md:py-28`} style={{ background: "#0C0C0E", zIndex: 2, borderTop: "1px solid rgba(255,255,255,.12)" }}>
      <div className="grid gap-16 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="font-['Geist'] font-bold" style={{ color: "#fff", fontSize: "clamp(28px,4vw,40px)", letterSpacing: "-1.5px" }}>{ui("entregue")}</h2>
          <ul className="mt-6 space-y-3">
            {items.map((e, i) => (
              <li key={i} className="font-['Geist']" style={{ color: "#9CA3AF", fontSize: 17, lineHeight: 1.5 }}>{e}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            {data.live && (
              <a href={data.live} target="_blank" rel="noopener noreferrer" className={`${btnBase} hover:bg-gray-100`} style={primary}>
                {ui("verSitio")}
              </a>
            )}
            {data.behance && (
              <a href={data.behance} target="_blank" rel="noopener noreferrer" className={data.live ? btnBase : `${btnBase} hover:bg-gray-100`} style={data.live ? secondary : primary}>
                {ui("verBehance")}
              </a>
            )}
            {data.figma && (
              <a href={data.figma} target="_blank" rel="noopener noreferrer" className={btnBase} style={secondary}>
                {ui("verFigma")}
              </a>
            )}
          </div>
        </div>
        <div>
          <h2 className="font-['Geist'] font-bold" style={{ color: "#fff", fontSize: "clamp(28px,4vw,40px)", letterSpacing: "-1.5px" }}>{ui("cierreTitulo")}</h2>
          <p className="mt-4 font-['Geist']" style={{ color: "#9CA3AF", fontSize: 17, lineHeight: 1.5, maxWidth: "36ch" }}>{ui("cierreTexto")}</p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className={btnBase} style={secondary}>
              {ui("agendar")}
            </a>
            <a href={`mailto:${EMAIL}`} className="font-['Geist'] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" style={{ color: "#9CA3AF", fontSize: 15, minHeight: 44, lineHeight: "44px" }}>
              {EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Siguiente proyecto ───────────────────────── */
function NextProject({ slug, ui }) {
  const next = getCase(slug);
  const t = useTranslations(`casos.${slug}`);
  const { start } = useCaseTransition();
  const ref = useRef(null);
  if (!next?.published) return null;
  const href = `/proyectos/${slug}`;
  return (
    <section style={{ background: "#0C0C0E", position: "relative", zIndex: 2 }} className={`${GUTTER} pb-16`}>
      <Link
        ref={ref}
        href={href}
        onClick={(e) => {
          e.preventDefault();
          start({ rect: ref.current.getBoundingClientRect(), color: next.color, href });
        }}
        className="block rounded-[32px] p-8 md:p-12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        style={{ background: next.color, color: next.ink }}
      >
        <span style={{ fontSize: 15, fontWeight: 500 }}>{ui("siguiente")}</span>
        <span className="mt-6 block font-['Geist'] font-bold" style={{ fontSize: "clamp(48px,10vw,140px)", letterSpacing: "-0.055em", lineHeight: 0.95 }}>
          {t("name")}
        </span>
      </Link>
    </section>
  );
}

/* ───────────────────────── Página ───────────────────────── */
export default function CaseStudy({ slug }) {
  const data = getCase(slug);
  const t = useTranslations(`casos.${slug}`);
  const ui = useTranslations("casos.ui");
  const reduce = useReducedMotion();
  if (!data) return null;
  return (
    <main style={{ overflowX: "clip", background: "#0C0C0E" }}>
      <Cover t={t} ui={ui} data={data} />
      {!data.mockup && data.phones && <PhonesBand phones={data.phones} ink={data.ink} bg={data.color} gutter={GUTTER} alt={`${t("name")} — ${ui("pantallas")}`} />}
      {data.mockup && <MacbookScroll src={data.mockup.src} w={data.mockup.w} h={data.mockup.h} alt={`${t("name")} — ${ui("pantallas")}`} bg={data.color} label={ui("pantallas")} />}
      <Challenge t={t} overlap={!reduce && !!data.mockup} />
      <Story t={t} ui={ui} data={data} />
      <Decisions t={t} />
      <Screens t={t} ui={ui} data={data} />
      <Closing t={t} ui={ui} data={data} />
      {data.next && <NextProject slug={data.next} ui={ui} />}
    </main>
  );
}