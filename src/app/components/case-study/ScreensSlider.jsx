"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";


const Chevron = ({ dir }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ transform: dir === "left" ? "rotate(180deg)" : undefined }}>
    <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const arrow = {
  width: 44,
  height: 44,
  borderRadius: 999,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
  background: "rgba(255,255,255,.08)",
  border: "1px solid rgba(255,255,255,.16)",
  transition: "opacity .2s",
};

export default function ScreensSlider({ images, altPrefix, label, prevLabel, nextLabel }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const go = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });

  const down = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft };
    setDragging(true);
  };
  const move = (e) => {
    if (!drag.current) return;
    ref.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const up = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <>
      <div className="mb-6 flex items-center justify-between md:mb-8">
        <h2 className="font-['Geist']" style={{ color: "rgba(255,255,255,.78)", fontSize: 12, fontWeight: 500, letterSpacing: "0.4px", textTransform: "uppercase" }}>
          {label}
        </h2>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label={prevLabel} style={{ ...arrow, opacity: edge.start ? 0.35 : 1 }}>
            <Chevron dir="left" />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label={nextLabel} style={{ ...arrow, opacity: edge.end ? 0.35 : 1 }}>
            <Chevron dir="right" />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        onScroll={update}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerLeave={up}
        className={`-mr-8 flex select-none gap-4 overflow-x-auto pr-8 sm:-mr-16 sm:pr-16 lg:-mr-24 lg:pr-24 md:gap-5 [&::-webkit-scrollbar]:hidden ${dragging ? "cursor-grabbing" : "cursor-grab snap-x snap-proximity"}`}
        style={{ scrollbarWidth: "none" }}
      >
        {images.map((img, i) => (
          <div
            key={`${img.src}-${i}`}
            className="h-[260px] flex-none snap-start overflow-hidden md:h-[340px]"
            style={{ borderRadius: 16, border: "1px solid rgba(255,255,255,.1)", background: "#fff", aspectRatio: img.ratio || undefined }}
          >
            <Image
              src={img.src}
              width={img.w}
              height={img.h}
              alt={`${altPrefix} ${i + 1}`}
              draggable={false}
              sizes="(min-width:768px) 450px, 300px"
              style={
                img.ratio
                  ? { height: "100%", width: "100%", objectFit: img.fit || "cover", objectPosition: img.pos || "center top", display: "block" }
                  : { height: "100%", width: "auto", display: "block" }
              }
            />
          </div>
        ))}
      </div>
    </>
  );
}