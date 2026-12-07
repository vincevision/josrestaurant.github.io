"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";

type SplitTextProps = {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p";
};

export function SplitText({ text, className = "", delay = 0, as = "h2" }: SplitTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const Tag = as;
  const words = text.split(" ");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.classList.add("is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`split-text ${className}`} aria-label={text} style={{ "--split-delay": `${delay}s` } as CSSProperties}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
          <span className="split-word inline-block" style={{ "--word-index": index } as CSSProperties}>
            {word}
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
