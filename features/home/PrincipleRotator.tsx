"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** Wording from the approved content/pages/about.md; keep in step. */
const PRINCIPLES = [
  { word: "Precision", rest: "in our work." },
  { word: "Integrity", rest: "in our judgement." },
  { word: "Perspective", rest: "in our approach." },
];

const INTERVAL_MS = 2600;

/**
 * The three principles, shown one at a time (text only, no card). It pauses on
 * hover or focus; choosing a dot shows that principle and stops the rotation
 * (WCAG 2.2.2). With reduced motion it does not rotate. Screen readers get all
 * three lines as a plain list.
 */
export function PrincipleRotator() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || stopped || paused) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % PRINCIPLES.length),
      INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [reduce, stopped, paused]);

  const current = PRINCIPLES[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ul className="sr-only">
        {PRINCIPLES.map((p) => (
          <li key={p.word}>
            {p.word} {p.rest}
          </li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="relative flex h-16 items-center overflow-hidden text-lg leading-snug md:text-xl"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={current.word}
            initial={
              reduce ? false : { opacity: 0, y: 14, filter: "blur(4px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, y: -14, filter: "blur(4px)" }
            }
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-semibold text-charcoal">{current.word}</span>{" "}
            <span className="text-slate">{current.rest}</span>
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-1 -ml-2 flex gap-1">
        {PRINCIPLES.map((p, i) => (
          <button
            key={p.word}
            type="button"
            aria-label={`Show ${p.word}`}
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i);
              setStopped(true);
            }}
            className="grid size-6 place-items-center rounded-btn"
          >
            <span
              className={`block h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-5 bg-teal-deep" : "w-1.5 bg-slate/40"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
