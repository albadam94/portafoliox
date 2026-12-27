"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "@/i18n/navigation";

const Ctx = createContext({ start: () => {} });
export const useCaseTransition = () => useContext(Ctx);

const EASE = [0.76, 0, 0.24, 1];

export default function CaseTransitionProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [state, setState] = useState(null); // { color, href, from, filled }
  const pushed = useRef(false);

  const start = useCallback(({ rect, color, href }) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    pushed.current = false;
    setState({
      color,
      href,
      filled: false,
      from: `inset(${rect.top}px ${vw - rect.right}px ${vh - rect.bottom}px ${rect.left}px round 10px)`,
    });
  }, []);

  const onFilled = () => {
    if (pushed.current || !state) return;
    pushed.current = true;
    setState((s) => (s ? { ...s, filled: true } : s));
    router.push(state.href);
  };

  useEffect(() => {
    if (!state?.filled || !state.href.endsWith(pathname)) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setState(null)));
    return () => cancelAnimationFrame(id);
  }, [pathname, state]);

  // Salvavidas por si la navegación falla
  useEffect(() => {
    if (!state?.filled) return;
    const id = setTimeout(() => setState(null), 4000);
    return () => clearTimeout(id);
  }, [state?.filled]);

  return (
    <Ctx.Provider value={{ start }}>
      {children}
      {state && (
        <motion.div
          aria-hidden
          className="fixed inset-0"
          style={{ zIndex: 9000, backgroundColor: state.color, pointerEvents: "all" }}
          initial={{ clipPath: state.from }}
          animate={{ clipPath: "inset(0px 0px 0px 0px round 0px)" }}
          transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
          onAnimationComplete={onFilled}
        />
      )}
    </Ctx.Provider>
  );
}