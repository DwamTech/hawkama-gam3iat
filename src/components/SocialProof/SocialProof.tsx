"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import LottieIcon from "@/components/LottieIcon/LottieIcon";
import styles from "./SocialProof.module.css";

export type ClientLogo = { name: string; src: string };

export default function SocialProof({ logos, illustrative = false }: { logos: readonly ClientLogo[]; illustrative?: boolean }) {
  const [paused, setPaused] = useState(false);

  if (!logos.length) return null;

  return (
    <section className={styles.strip} dir="rtl" lang="ar" aria-label="عملاء وثقوا بنا">
      <header className={styles.header}>
        <small dir="ltr">02 / SOCIAL PROOF</small>
        <h2>عملاء <em>وثقوا بنا</em></h2>
        {illustrative && <p className={styles.note}>الشعارات المعروضة أمثلة توضيحية وليست شعارات عملاء فعليين</p>}
        <button type="button" aria-label={paused ? "استئناف حركة الشعارات" : "إيقاف حركة الشعارات"} aria-pressed={paused}
          onClick={() => setPaused(value => !value)}>
          <LottieIcon icon={paused ? "play" : "pause"} className={styles.controlIcon} />
          {paused ? "استئناف الحركة" : "إيقاف الحركة"}
        </button>
      </header>
      <div className={styles.window}>
        <div className={styles.track} data-paused={paused} style={{ "--duration": Math.max(38, logos.length * 6) + "s" } as CSSProperties}>
          {[0, 1].map(copy => (
            <ul key={copy} className={styles.group} aria-hidden={copy === 1 || undefined}>
              {logos.map(logo => (
                <li key={logo.src}>
                  <Image src={logo.src} alt={copy ? "" : logo.name} width={180} height={70} unoptimized />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
