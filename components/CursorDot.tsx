"use client";

import { useEffect, useRef } from "react";

export default function CursorDot() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    const move = (e: MouseEvent) => {
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };

    const onOver = (e: Event) => {
      if ((e.target as HTMLElement).closest("a")) dot.classList.add("is-hover");
    };
    const onOut = (e: Event) => {
      if ((e.target as HTMLElement).closest("a")) dot.classList.remove("is-hover");
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      className="cursor-dot pointer-events-none fixed left-0 top-0 z-50 hidden h-3 w-3 rounded-full bg-accent mix-blend-difference sm:block"
    />
  );
}
