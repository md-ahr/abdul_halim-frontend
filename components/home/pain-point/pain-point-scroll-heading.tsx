"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

const COLOR_WHITE = "#ffffff";
const COLOR_GRAY = "#aaaeb2";

const HEADING_TEXT =
  "If you struggle to focus, feel overwhelmed by endless tasks, or procrastinate instead of making progress, you’re not alone.";

const WORDS = HEADING_TEXT.split(/\s+/);

const WORD_KEYS = WORDS.map((word, index) => {
  const prefix = WORDS.slice(0, index).filter((w) => w === word).length;
  return prefix === 0 ? word : `${word}-${prefix + 1}`;
}) as readonly string[];

type PainPointScrollHeadingProps = Readonly<{
  sectionId: string;
}>;

export function PainPointScrollHeading({ sectionId }: PainPointScrollHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const heading = headingRef.current;
    const section = document.getElementById(sectionId);
    if (!heading || !section) {
      return;
    }

    const wordEls = gsap.utils.toArray<HTMLElement>(heading.querySelectorAll("[data-word]"));
    if (wordEls.length === 0) {
      return;
    }

    lastScrollY.current = globalThis.window.scrollY;

    let raf = 0;

    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = globalThis.window.scrollY;
        const delta = y - lastScrollY.current;
        lastScrollY.current = y;

        if (Math.abs(delta) < 0.5) {
          return;
        }

        const rect = section.getBoundingClientRect();
        const inView = rect.top < globalThis.window.innerHeight && rect.bottom > 0;
        if (!inView) {
          return;
        }

        const scrollingDown = delta > 0;
        const target = scrollingDown ? COLOR_WHITE : COLOR_GRAY;

        gsap.to(wordEls, {
          color: target,
          duration: 0.28,
          ease: "power2.out",
          stagger: 0.035,
          overwrite: "auto",
        });
      });
    };

    globalThis.window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      globalThis.window.removeEventListener("scroll", handleScroll);
    };
  }, [sectionId]);

  return (
    <h2
      ref={headingRef}
      className="heading-1 max-w-[928px] text-center font-normal tracking-[-0.02em] text-balance"
    >
      {WORDS.map((word, index) => (
        <span key={WORD_KEYS[index]} data-word className="inline" style={{ color: COLOR_GRAY }}>
          {word}
          {index < WORDS.length - 1 ? " " : ""}
        </span>
      ))}
    </h2>
  );
}
