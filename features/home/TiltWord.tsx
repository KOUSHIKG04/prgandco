"use client";

import { useState } from "react";

/**
 * A word whose letters each tilt a random way when the pointer is on it (the
 * "Why?" in the home bento, owner's request 19 Dec 2026), and settle back
 * when it leaves. No movement under reduced motion.
 */
export function TiltWord({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const letters = [...text];
  const [turns, setTurns] = useState<number[]>(() => letters.map(() => 0));

  // Each letter between 8° and 20°, to the left or the right.
  const tilt = () =>
    setTurns(
      letters.map(
        () => (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 12),
      ),
    );

  return (
    <p
      onPointerEnter={tilt}
      onPointerLeave={() => setTurns(letters.map(() => 0))}
      className={`w-fit ${className}`}
    >
      <span className="sr-only">{text}</span>
      {letters.map((l, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block motion-reduce:transform-none!"
          style={{
            transform: `rotate(${turns[i]}deg)`,
            transition: `transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 30}ms`,
          }}
        >
          {l}
        </span>
      ))}
    </p>
  );
}
