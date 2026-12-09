"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./RevealSection.module.css";

export default function RevealSection({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches) return;

    element.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.reveal = "entered";
      observer.disconnect();
    }, { rootMargin: "0px 0px -22% 0px", threshold: 0.01 });

    const showWithoutMotion = () => {
      if (!motionPreference.matches) return;
      element.removeAttribute("data-reveal");
      observer.disconnect();
    };

    observer.observe(element);
    motionPreference.addEventListener("change", showWithoutMotion);

    return () => {
      observer.disconnect();
      motionPreference.removeEventListener("change", showWithoutMotion);
    };
  }, []);

  return <div ref={container} className={styles.reveal}>{children}</div>;
}
