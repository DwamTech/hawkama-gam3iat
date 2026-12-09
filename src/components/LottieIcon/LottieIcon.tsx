"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";
import demo from "./animations/demo.json";
import dashboard from "./animations/dashboard.json";
import intro from "./animations/intro.json";
import governance from "./animations/governance.json";
import content from "./animations/content.json";
import programs from "./animations/programs.json";
import services from "./animations/services.json";
import engagement from "./animations/engagement.json";
import reports from "./animations/reports.json";
import target from "./animations/target.json";
import layers from "./animations/layers.json";
import growth from "./animations/growth.json";
import shieldLight from "./animations/shieldLight.json";
import brand from "./animations/brand.json";
import chevron from "./animations/chevron.json";
import check from "./animations/check.json";
import arrow from "./animations/arrow.json";
import play from "./animations/play.json";
import pause from "./animations/pause.json";
import up from "./animations/up.json";

const animations = {
  demo, dashboard, intro, governance, content, programs, services, engagement,
  reports, target, layers, growth, shieldLight, brand, chevron, check,
  arrow, play, pause, up,
};

export type LottieIconName = keyof typeof animations;

export default function LottieIcon({ icon, className }: { icon: LottieIconName; className?: string }) {
  const container = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let animation: AnimationItem | undefined;
    let disposed = false;
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      if (motionPreference.matches) animation?.goToAndStop(0, true);
      else animation?.play();
    };

    import("lottie-web").then(({ default: lottie }) => {
      if (disposed || !container.current) return;
      animation = lottie.loadAnimation({
        container: container.current,
        renderer: "svg",
        loop: true,
        autoplay: !motionPreference.matches,
        animationData: structuredClone(animations[icon]),
      });
      updateMotion();
    });
    motionPreference.addEventListener("change", updateMotion);

    return () => {
      disposed = true;
      motionPreference.removeEventListener("change", updateMotion);
      animation?.destroy();
    };
  }, [icon]);

  return <span ref={container} className={className} aria-hidden="true" />;
}
